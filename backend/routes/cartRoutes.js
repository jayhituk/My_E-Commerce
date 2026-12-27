const express = require('express');
const router = express.Router();
const cartController = require('../controller/cartController');
const upload = require('../middleware/upload');
const { protectUser } = require('../middleware/authmiddleware'); // Apna user auth middleware import karo

router.get('/', protectUser, cartController.getCart);
router.post(
  '/add',
  protectUser,
  upload.array('customImages', 5), // Photo mug/frame ke liye custom photos
  cartController.addToCart
);
router.put('/item/:itemId', protectUser, cartController.updateCartItem);
router.delete('/item/:itemId', protectUser, cartController.removeCartItem);
router.delete('/clear', protectUser, cartController.clearCart);

module.exports = router;
