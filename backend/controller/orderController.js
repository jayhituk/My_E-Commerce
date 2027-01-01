const Order = require("../models/OrderModel");
const Cart = require("../models/CartModel");
const Product = require("../models/productsModel");

const ALLOWED_ORDER_STATUSES = [
  "Placed",
  "Customizing",
  "Packed",
  "Shipped",
  "Delivered",
  "Cancelled",
];

const ALLOWED_PAYMENT_STATUSES = ["Pending", "Paid", "Failed", "Refunded"];

// Helper: Single item ka current DB price calculate karo (variant + customization + gift wrap)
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

  if (
    customizationData.includeGiftWrap &&
    product.giftOptions?.giftWrapAvailable
  ) {
    unitPrice += product.giftOptions?.giftWrapCharge || 0;
  }

  return unitPrice;
};

// POST /orders/place  (User: Cart se order create karo)
const placeOrder = async (req, res) => {
  const decrementedItems = [];

  try {
    const userId = req.user?._id || req.user;
    const { shippingAddress, paymentMethod = "COD" } = req.body;

    if (
      !shippingAddress?.recipientName ||
      !shippingAddress?.recipientPhone ||
      !shippingAddress?.street ||
      !shippingAddress?.city ||
      !shippingAddress?.state ||
      !shippingAddress?.pincode
    ) {
      return res.status(400).json({
        success: false,
        message: "Complete shipping address is required",
      });
    }

    const cart = await Cart.findOne({ user: userId }).populate("items.product");
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Your cart is empty",
      });
    }

    // 1. Current DB price verify karke order items snapshot & totalAmount tayyar karo
    const orderItems = [];
    let totalAmount = 0;

    for (const item of cart.items) {
      const product = item.product;
      if (!product || !product.isActive) {
        return res.status(400).json({
          success: false,
          message: "One of the products in your cart is no longer available",
        });
      }

      const productTitle = product.title || product.name || "Gift Item";
      const qty = Math.max(1, Number(item.quantity) || 1);

      const customizationData = {
        customText: item.customizationData?.customText || "",
        uploadedImages: Array.isArray(item.customizationData?.uploadedImages)
          ? item.customizationData.uploadedImages
          : [],
        giftMessage: item.customizationData?.giftMessage || "",
        includeGiftWrap: Boolean(item.customizationData?.includeGiftWrap),
      };

      const unitPrice = calculateItemUnitPrice(
        product,
        item.variantLabel || null,
        customizationData
      );
      const itemTotal = unitPrice * qty;
      totalAmount += itemTotal;

      orderItems.push({
        product: product._id,
        title: productTitle,
        image:
          typeof product.images?.[0] === "string"
            ? product.images[0]
            : product.images?.[0]?.url || "",
        variantLabel: item.variantLabel || null,
        quantity: qty,
        priceAtPurchase: itemTotal,
        customizationData,
      });
    }

    // 2. Atomic stock decrement (stock >= qty check ke saath, race condition se bachne ke liye)
    for (const item of orderItems) {
      const updatedProduct = await Product.findOneAndUpdate(
        { _id: item.product, isActive: true, stock: { $gte: item.quantity } },
        { $inc: { stock: -item.quantity } },
        { returnDocument: "after" }
      );

      if (!updatedProduct) {
        // Agar koi item out-of-stock nikla, toh pehle decrement kiye gaye items ka stock wapas badha do
        await Promise.all(
          decrementedItems.map((d) =>
            Product.findByIdAndUpdate(d.product, { $inc: { stock: d.quantity } })
          )
        );
        return res.status(400).json({
          success: false,
          message: `Insufficient stock for ${item.title}`,
        });
      }

      decrementedItems.push({ product: item.product, quantity: item.quantity });
    }

    const deliveryCharge = totalAmount >= 999 ? 0 : 49;
    const finalAmount = totalAmount + deliveryCharge;

    // 3. Order create karo
    const order = await Order.create({
      user: userId,
      items: orderItems,
      shippingAddress,
      paymentMethod,
      paymentStatus: "Pending",
      orderStatus: "Placed",
      totalAmount,
      deliveryCharge,
      finalAmount,
    });

    // 4. Order place hote hi Cart clear karo
    cart.items = [];
    cart.totalPrice = 0;
    await cart.save();

    return res.status(201).json({
      success: true,
      message: "Order placed successfully",
      data: order,
    });
  } catch (error) {
    // Agar Order.create fail ho jaye, toh decrement kiya hua stock rollback kar do
    if (decrementedItems.length > 0) {
      await Promise.all(
        decrementedItems.map((d) =>
          Product.findByIdAndUpdate(d.product, { $inc: { stock: d.quantity } })
        )
      ).catch(() => {});
    }
    return res.status(500).json({ success: false, message: error.message });
  }
};

// GET /orders/my  (User: Apne orders dekho)
const getMyOrders = async (req, res) => {
  try {
    const userId = req.user?._id || req.user;
    const orders = await Order.find({ user: userId }).sort("-createdAt");
    return res.status(200).json({ success: true, data: orders });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// GET /orders/:id  (User: Single order detail)
const getOrderById = async (req, res) => {
  try {
    const userId = req.user?._id || req.user;
    const order = await Order.findOne({ _id: req.params.id, user: userId });

    if (!order) {
      return res
        .status(404)
        .json({ success: false, message: "Order not found" });
    }

    return res.status(200).json({ success: true, data: order });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
};

// GET /orders/admin/all  (Admin: Saare orders dekho)
const getAllOrders = async (req, res) => {
  try {
    const { status } = req.query;
    const filter = status ? { orderStatus: status } : {};

    const orders = await Order.find(filter)
      .populate("user", "fullName email PhoneNumber")
      .sort("-createdAt");

    return res.status(200).json({ success: true, data: orders });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// PUT /orders/admin/:id/status  (Admin: Order status update karo)
const updateOrderStatus = async (req, res) => {
  try {
    const { orderStatus, paymentStatus, currentLocation, note } = req.body;

    if (orderStatus && !ALLOWED_ORDER_STATUSES.includes(orderStatus)) {
      return res.status(400).json({
        success: false,
        message: "Invalid order status",
      });
    }

    if (paymentStatus && !ALLOWED_PAYMENT_STATUSES.includes(paymentStatus)) {
      return res.status(400).json({
        success: false,
        message: "Invalid payment status",
      });
    }

    const order = await Order.findById(req.params.id);
    if (!order) {
      return res
        .status(404)
        .json({ success: false, message: "Order not found" });
    }

    if (order.paymentStatus === "Failed") {
      return res.status(400).json({
        success: false,
        message: "Failed order cannot be updated",
      });
    }

    if (orderStatus) order.orderStatus = orderStatus;
    if (paymentStatus) order.paymentStatus = paymentStatus;
    if (currentLocation) order.currentLocation = currentLocation;

    // Har update ko tracking timeline me add karein
    if (orderStatus || currentLocation || note) {
      order.trackingHistory.push({
        status: orderStatus || order.orderStatus,
        location: currentLocation || order.currentLocation,
        note: note || "",
        updatedAt: new Date(),
      });
    }

    await order.save();

    return res.status(200).json({
      success: true,
      message: "Order status updated",
      data: order,
    });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
};

module.exports = {
  placeOrder,
  getMyOrders,
  getOrderById,
  getAllOrders,
  updateOrderStatus,
};
