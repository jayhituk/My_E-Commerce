const Order = require("../models/OrderModel");
const Cart = require("../models/CartModel");
const Product = require("../models/productsModel");

// POST /orders/place  (User: Cart se order create karo)
const placeOrder = async (req, res) => {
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

    // Stock check aur order items snapshot tayyar karo
    const orderItems = [];
    for (const item of cart.items) {
      const product = item.product;
      if (!product || !product.isActive) {
        return res.status(400).json({
          success: false,
          message: "One of the products in your cart is no longer available",
        });
      }
      const productTitle = product.title || product.name || "Gift Item";
      if (product.stock < item.quantity) {
        return res.status(400).json({
          success: false,
          message: `Insufficient stock for ${productTitle}`,
        });
      }

      orderItems.push({
        product: product._id,
        title: productTitle,
        image:
          typeof product.images?.[0] === "string"
            ? product.images[0]
            : product.images?.[0]?.url || "",
        variantLabel: item.variantLabel,
        quantity: item.quantity,
        priceAtPurchase: item.itemTotal,
        customizationData: item.customizationData,
      });
    }

    const totalAmount = cart.totalPrice;
    const deliveryCharge = totalAmount >= 999 ? 0 : 49; // Example rule
    const finalAmount = totalAmount + deliveryCharge;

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

    // Product stock decrement karo
    await Promise.all(
      cart.items.map((item) =>
        Product.findByIdAndUpdate(item.product._id, {
          $inc: { stock: -item.quantity },
        }),
      ),
    );

    // Order place hote hi Cart clear karo
    cart.items = [];
    cart.totalPrice = 0;
    await cart.save();

    return res.status(201).json({
      success: true,
      message: "Order placed successfully",
      data: order,
    });
  } catch (error) {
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

    const order = await Order.findById(req.params.id);
    if (!order) {
      return res
        .status(404)
        .json({ success: false, message: "Order not found" });
    }

    if (order.paymentStatus === "Failed" || order.orderStatus === "Failed") {
      return res.status(400).json({
        success: false,
        message: "Failed order can Not update ",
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
