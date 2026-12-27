const Cart = require('../models/CartModel');
const Product = require('../models/productsModel');
const uploadToCloudinary = require('../utils/uploadToCloudinary');

// Helper: JSON string ko parse karo (form-data ke liye)
const parseJSONField = (field) => {
  if (typeof field === 'string') {
    try {
      return JSON.parse(field);
    } catch {
      return field;
    }
  }
  return field;
};

// Helper: Cart total calculate karo
const recalculateCartTotal = (cart) => {
  cart.totalPrice = cart.items.reduce((sum, item) => sum + item.itemTotal, 0);
};

// Helper: Single item ka price calculate karo (base price + gift charges)
const calculateItemUnitPrice = (product, variantLabel, customizationData = {}) => {
  let unitPrice = product.discountPrice ?? product.price;

  if (variantLabel && product.variants?.length) {
    const variant = product.variants.find((v) => v.label === variantLabel);
    if (variant?.price) unitPrice = variant.price;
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

// POST /cart/add
const addToCart = async (req, res) => {
  try {
    const userId = req.user?._id || req.user;
    const { productId, quantity = 1, variantLabel = null } = req.body;
    const customizationData = parseJSONField(req.body.customizationData) || {};

    const product = await Product.findById(productId);
    if (!product || !product.isActive) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    // Agar user ne customization photo upload ki hai (e.g., photo frame/mug ke liye)
    let uploadedImages = [];
    if (req.files?.length) {
      const results = await Promise.all(
        req.files.map((file) => uploadToCloudinary(file.buffer, 'gift_store/customizations'))
      );
      uploadedImages = results.map((r) => r.secure_url);
    }

    const finalCustomization = {
      customText: customizationData.customText || '',
      uploadedImages,
      giftMessage: customizationData.giftMessage || '',
      includeGiftWrap: Boolean(customizationData.includeGiftWrap),
    };

    const qty = Math.max(1, Number(quantity));
    const unitPrice = calculateItemUnitPrice(product, variantLabel, finalCustomization);

    let cart = await Cart.findOne({ user: userId });
    if (!cart) {
      cart = new Cart({ user: userId, items: [] });
    }

    // Note: Personalized items ko alag row me rakha hai taaki custom text/photo overwrite na ho
    const hasCustomization =
      finalCustomization.customText ||
      finalCustomization.uploadedImages.length > 0 ||
      finalCustomization.giftMessage;

    const existingIndex = !hasCustomization
      ? cart.items.findIndex(
        (item) =>
          item.product.toString() === productId &&
          item.variantLabel === variantLabel &&
          !item.customizationData.customText &&
          !item.customizationData.uploadedImages?.length &&
          !item.customizationData.giftMessage &&
          item.customizationData.includeGiftWrap === finalCustomization.includeGiftWrap
      )
      : -1;

    if (existingIndex > -1) {
      cart.items[existingIndex].quantity += qty;
      cart.items[existingIndex].itemTotal =
        cart.items[existingIndex].quantity * unitPrice;
    } else {
      cart.items.push({
        product: productId,
        quantity: qty,
        variantLabel,
        customizationData: finalCustomization,
        itemTotal: qty * unitPrice,
      });
    }

    recalculateCartTotal(cart);
    await cart.save();
    await cart.populate(
      'items.product',
      'name title price discountPrice images stock isCustomizable giftOptions customizationOptions'
    );
    
    return res.status(200).json({
      success: true,
      message: 'Added to cart',
      data: cart,
    });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
};

// GET /cart
const getCart = async (req, res) => {
  try {
    const userId = req.user?._id || req.user;
    const cart = await Cart.findOne({ user: userId }).populate(
      'items.product',
      'name title price discountPrice images stock isCustomizable giftOptions customizationOptions'
    );


    if (!cart) {
      return res.status(200).json({
        success: true,
        data: { items: [], totalPrice: 0 },
      });
    }

    return res.status(200).json({ success: true, data: cart });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// PUT /cart/item/:itemId  (Quantity update)
const updateCartItem = async (req, res) => {
  try {
    const userId = req.user?._id || req.user;
    const { itemId } = req.params;
    const { quantity } = req.body;

    const qty = Number(quantity);
    if (!qty || qty < 1) {
      return res.status(400).json({ success: false, message: 'Quantity must be at least 1' });
    }

    const cart = await Cart.findOne({ user: userId });
    if (!cart) {
      return res.status(404).json({ success: false, message: 'Cart not found' });
    }

    const item = cart.items.id(itemId);
    if (!item) {
      return res.status(404).json({ success: false, message: 'Item not found in cart' });
    }

    const product = await Product.findById(item.product);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product no longer exists' });
    }

    const unitPrice = calculateItemUnitPrice(
      product,
      item.variantLabel,
      item.customizationData
    );

    item.quantity = qty;
    item.itemTotal = qty * unitPrice;

    recalculateCartTotal(cart);
    await cart.save();

    return res.status(200).json({
      success: true,
      message: 'Cart updated',
      data: cart,
    });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
};

// DELETE /cart/item/:itemId
const removeCartItem = async (req, res) => {
  try {
    const userId = req.user?._id || req.user;
    const { itemId } = req.params;

    const cart = await Cart.findOne({ user: userId });
    if (!cart) {
      return res.status(404).json({ success: false, message: 'Cart not found' });
    }

    cart.items = cart.items.filter((item) => item._id.toString() !== itemId);
    recalculateCartTotal(cart);
    await cart.save();

    return res.status(200).json({
      success: true,
      message: 'Item removed from cart',
      data: cart,
    });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
};

// DELETE /cart/clear
const clearCart = async (req, res) => {
  try {
    const userId = req.user?._id || req.user;
    const cart = await Cart.findOne({ user: userId });

    if (cart) {
      cart.items = [];
      cart.totalPrice = 0;
      await cart.save();
    }

    return res.status(200).json({
      success: true,
      message: 'Cart cleared',
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  addToCart,
  getCart,
  updateCartItem,
  removeCartItem,
  clearCart,
};
