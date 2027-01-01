const crypto = require('crypto');
const razorpay = require('../config/razorpay');
const Order = require('../models/OrderModel');
const Product = require('../models/productsModel');
const Cart = require('../models/CartModel');

// Helper: Single item ka real unit price calculate karein (variant + customization + gift wrap)
const calculateItemUnitPrice = (product, variantLabel, customizationData = {}) => {
  let unitPrice = product.discountPrice ?? product.price;

  if (variantLabel && product.variants?.length) {
    const variant = product.variants.find((v) => v.label === variantLabel);
    if (variant?.price !== undefined && variant?.price !== null) {
      unitPrice = variant.price;
    }
  }

  if (
    product.isCustomizable &&
    (customizationData.customText || customizationData.uploadedImages?.length)
  ) {
    unitPrice += product.customizationOptions?.extraCharge || 0;
  }

  if (customizationData.includeGiftWrap && product.giftOptions?.giftWrapAvailable) {
    unitPrice += product.giftOptions?.giftWrapCharge || 0;
  }

  return unitPrice;
};

// 1. Create Razorpay Order + Save DB Order (Pending)
exports.createOrder = async (req, res) => {
  try {
    const { items, shippingAddress } = req.body;
    // Sirf auth middleware se userId lein (req.body.userId fallback hata diya)
    const userId = req.user?._id || req.user?.id;

    if (!userId) {
      return res.status(401).json({ success: false, message: 'User login required' });
    }
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ success: false, message: 'Order items are required' });
    }

    if (
      !shippingAddress?.recipientName ||
      !shippingAddress?.recipientPhone ||
      !shippingAddress?.street ||
      !shippingAddress?.city ||
      !shippingAddress?.pincode
    ) {
      return res.status(400).json({
        success: false,
        message: 'Complete shipping address is required',
      });
    }

    // DB se real price, active status aur stock verify/calculate karein
    let totalAmount = 0;
    const validatedItems = [];

    for (const item of items) {
      const product = await Product.findById(item.product);
      if (!product || !product.isActive) {
        return res.status(404).json({
          success: false,
          message: `Product not available: ${item.product}`,
        });
      }

      const qty = Math.max(1, Number(item.quantity) || 1);
      const productTitle = product.name || product.title || 'Gift Item';

      // Stock check
      if (product.stock < qty) {
        return res.status(400).json({
          success: false,
          message: `Insufficient stock for ${productTitle}`,
        });
      }

      const customizationData = {
        customText: item.customizationData?.customText || '',
        uploadedImages: Array.isArray(item.customizationData?.uploadedImages)
          ? item.customizationData.uploadedImages
          : [],
        giftMessage: item.customizationData?.giftMessage || '',
        includeGiftWrap: Boolean(item.customizationData?.includeGiftWrap),
      };

      const unitPrice = calculateItemUnitPrice(
        product,
        item.variantLabel || null,
        customizationData
      );
      const itemTotal = unitPrice * qty;
      totalAmount += itemTotal;

      validatedItems.push({
        product: product._id,
        title: productTitle,
        image:
          (typeof product.images?.[0] === 'object'
            ? product.images[0]?.url
            : product.images?.[0]) || '',
        variantLabel: item.variantLabel || null,
        quantity: qty,
        priceAtPurchase: itemTotal,
        customizationData,
      });
    }

    // Server-side delivery charge rule (client se nahi lena)
    const deliveryCharge = totalAmount >= 999 ? 0 : 49;
    const finalAmount = totalAmount + deliveryCharge;

    // Razorpay order create karein (amount paise me)
    const rzpOrder = await razorpay.orders.create({
      amount: Math.round(finalAmount * 100),
      currency: 'INR',
      receipt: `jk_${Date.now()}`,
    });

    // MongoDB me Order save karein
    const newOrder = await Order.create({
      user: userId,
      items: validatedItems,
      shippingAddress,
      paymentMethod: 'ONLINE',
      paymentStatus: 'Pending',
      orderStatus: 'Placed',
      totalAmount,
      deliveryCharge,
      finalAmount,
      razorpayOrderId: rzpOrder.id,
    });

    return res.status(200).json({
      success: true,
      order: rzpOrder,
      dbOrderId: newOrder._id,
      key: process.env.RAZORPAY_KEY_ID,
    });
  } catch (err) {
    console.error('Razorpay createOrder error:', err);
    return res.status(500).json({
      success: false,
      message: err.message || 'Failed to create order',
    });
  }
};

// 2. Verify Razorpay Signature & Mark Order 'Paid'
exports.verifyPayment = async (req, res) => {
  try {
    const userId = req.user?._id || req.user?.id;
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    } = req.body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({
        success: false,
        message: 'Missing Razorpay payment details',
      });
    }

    // Logged-in user ka order fetch karein
    const existingOrder = await Order.findOne({
      razorpayOrderId: razorpay_order_id,
      user: userId,
    });

    if (!existingOrder) {
      return res.status(404).json({
        success: false,
        message: 'Order not found',
      });
    }

    // Duplicate-payment guard: agar pehle hi Paid ho chuka hai
    if (existingOrder.paymentStatus === 'Paid') {
      return res.status(200).json({
        success: true,
        message: 'Payment already verified',
        order: existingOrder,
      });
    }

    const sign = `${razorpay_order_id}|${razorpay_payment_id}`;
    const expectedSign = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(sign)
      .digest('hex');

    if (expectedSign !== razorpay_signature) {
      // Sirf Pending order ko hi Failed mark karein
      await Order.findOneAndUpdate(
        { _id: existingOrder._id, paymentStatus: { $ne: 'Paid' } },
        { paymentStatus: 'Failed' }
      );
      return res.status(400).json({
        success: false,
        message: 'Invalid payment signature',
      });
    }

    // Atomic update taaki race condition me do baar stock decrement na ho
    const updatedOrder = await Order.findOneAndUpdate(
      { _id: existingOrder._id, paymentStatus: { $ne: 'Paid' } },
      {
        razorpayPaymentId: razorpay_payment_id,
        paymentStatus: 'Paid',
      },
      { returnDocument: "after" }
    );

    if (!updatedOrder) {
      const latestOrder = await Order.findById(existingOrder._id);
      return res.status(200).json({
        success: true,
        message: 'Payment already verified',
        order: latestOrder,
      });
    }

    // Stock decrement karein
    await Promise.all(
      updatedOrder.items.map((item) =>
        Product.findByIdAndUpdate(item.product, {
          $inc: { stock: -item.quantity },
        })
      )
    );

    // User ka cart clear karein
    await Cart.findOneAndUpdate(
      { user: userId },
      { items: [], totalPrice: 0 }
    );

    return res.status(200).json({
      success: true,
      message: 'Payment verified & order confirmed',
      order: updatedOrder,
    });
  } catch (err) {
    console.error('Razorpay verifyPayment error:', err);
    return res.status(500).json({
      success: false,
      message: 'Payment verification failed',
    });
  }
};
