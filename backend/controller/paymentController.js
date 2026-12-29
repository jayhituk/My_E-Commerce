const crypto = require('crypto');
const razorpay = require('../config/razorpay');
const Order = require('../models/OrderModel');       // apna exact filename check karein
const Product = require('../models/productsModel');   // apna exact filename check karein

// 1. Create Razorpay Order + Save DB Order (Pending)
exports.createOrder = async (req, res) => {
  try {
    const { items, shippingAddress, deliveryCharge = 0 } = req.body;
    const userId = req.user?._id || req.user?.id || req.body.userId;

    if (!userId) {
      return res.status(401).json({ message: 'User login required' });
    }
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: 'Order items are required' });
    }

    // DB se real price verify/calculate karein
    let totalAmount = 0;
    const validatedItems = [];

    for (const item of items) {
      const product = await Product.findById(item.product);
      if (!product) {
        return res.status(404).json({ message: `Product not found: ${item.product}` });
      }

      const unitPrice = product.discountPrice || product.price;
      const qty = Math.max(1, Number(item.quantity) || 1);
      const itemTotal = unitPrice * qty;
      totalAmount += itemTotal;

      validatedItems.push({
        product: product._id,
        title: item.title || product.name || product.title,
        image:
          item.image ||
          (typeof product.images?.[0] === 'object'
            ? product.images[0]?.url
            : product.images?.[0]) ||
          '',
        variantLabel: item.variantLabel || null,
        quantity: qty,
        priceAtPurchase: itemTotal,
        customizationData: {
          customText: item.customizationData?.customText || '',
          uploadedImages: item.customizationData?.uploadedImages || [],
          giftMessage: item.customizationData?.giftMessage || '',
          includeGiftWrap: Boolean(item.customizationData?.includeGiftWrap),
        },
      });
    }

    const safeDeliveryCharge = Number(deliveryCharge) || 0;
    const finalAmount = totalAmount + safeDeliveryCharge;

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
      deliveryCharge: safeDeliveryCharge,
      finalAmount,
      razorpayOrderId: rzpOrder.id,
    });

    res.status(200).json({
      success: true,
      order: rzpOrder,
      dbOrderId: newOrder._id,
      key: process.env.RAZORPAY_KEY_ID,
    });
  } catch (err) {
    console.error('Razorpay createOrder error:', err);
    res.status(500).json({ message: err.message || 'Failed to create order' });
  }
};

// 2. Verify Razorpay Signature & Mark Order 'Paid'
exports.verifyPayment = async (req, res) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    } = req.body;

    const sign = `${razorpay_order_id}|${razorpay_payment_id}`;
    const expectedSign = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(sign)
      .digest('hex');

    if (expectedSign !== razorpay_signature) {
      await Order.findOneAndUpdate(
        { razorpayOrderId: razorpay_order_id },
        { paymentStatus: 'Failed' }
      );
      return res.status(400).json({
        success: false,
        message: 'Invalid payment signature',
      });
    }

    const updatedOrder = await Order.findOneAndUpdate(
      { razorpayOrderId: razorpay_order_id },
      {
        razorpayPaymentId: razorpay_payment_id,
        paymentStatus: 'Paid',
      },
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: 'Payment verified & order confirmed',
      order: updatedOrder,
    });
  } catch (err) {
    console.error('Razorpay verifyPayment error:', err);
    res.status(500).json({ message: 'Payment verification failed' });
  }
};
