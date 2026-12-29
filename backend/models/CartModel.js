const mongoose = require('mongoose');

const cartItemSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true,
  },
  quantity: {
    type: Number,
    required: true,
    min: 1,
    default: 1,
  },
  variantLabel: {
    type: String, // e.g., "Red / Medium" (agar variant select kiya ho)
    default: null,
  },
  customizationData: {
    customText: { type: String, default: '' },        // Print hone wala naam/quote
    uploadedImages: [{ type: String }],               // Cloudinary URLs (photo mug/frame ke liye)
    giftMessage: { type: String, default: '' },       // Greeting card message
    includeGiftWrap: { type: Boolean, default: false },
  },
  itemTotal: {
    type: Number, // Product price + customization charge + gift wrap charge
    required: true,
    default: 0,
  },
});

const cartSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'user', // Aapke user model ka naam match kar lena
      required: true,
      unique: true, // Ek user ka ek hi active cart
    },
    items: [cartItemSchema],
    totalPrice: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Cart', cartSchema);
