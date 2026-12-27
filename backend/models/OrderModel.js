const mongoose = require("mongoose");

const orderItemSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product",
    required: true,
  },
  title: { type: String, required: true },
  image: { type: String, default: "" },
  variantLabel: { type: String, default: null },
  quantity: { type: Number, required: true, min: 1 },
  priceAtPurchase: { type: Number, required: true }, // Total for this row (itemTotal)
  customizationData: {
    customText: { type: String, default: "" },
    uploadedImages: [{ type: String }],
    giftMessage: { type: String, default: "" },
    includeGiftWrap: { type: Boolean, default: false },
  },
});

const orderSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      required: true,
    },
    items: [orderItemSchema],
    shippingAddress: {
      recipientName: { type: String, required: true, trim: true },
      recipientPhone: { type: String, required: true, trim: true },
      street: { type: String, required: true, trim: true },
      city: { type: String, required: true, trim: true },
      state: { type: String, required: true, trim: true },
      pincode: { type: String, required: true, trim: true },
    },
    paymentMethod: {
      type: String,
      enum: ["COD", "ONLINE"],
      default: "COD",
    },
    paymentStatus: {
      type: String,
      enum: ["Pending", "Paid", "Failed", "Refunded"],
      default: "Pending",
    },
    orderStatus: {
      type: String,
      enum: [
        "Placed",
        "Customizing",
        "Packed",
        "Shipped",
        "Delivered",
        "Cancelled",
      ],
      default: "Placed",
    },
    totalAmount: {
      type: Number,
      required: true,
    },
    currentLocation: {
      type: String,
      default: "Order Received - Preparing",
    },
    trackingHistory: [
      {
        status: { type: String },
        location: { type: String },
        note: { type: String, default: "" },
        updatedAt: { type: Date, default: Date.now },
      },
    ],

    deliveryCharge: {
      type: Number,
      default: 0,
    },
    finalAmount: {
      type: Number,
      required: true,
    },
    razorpayOrderId: { type: String, default: null },
    razorpayPaymentId: { type: String, default: null },
  },
  { timestamps: true },
);

module.exports = mongoose.models.Order || mongoose.model("Order", orderSchema);
