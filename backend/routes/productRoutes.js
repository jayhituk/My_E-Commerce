const express = require('express');
const router = express.Router();
const productController = require('../controller/productController');
const upload = require('../middleware/upload');
const { authAdmin, requireSuperAdmin } = require('../middleware/adminMiddleware');

const productMediaUpload = upload.fields([
  { name: 'images', maxCount: 5 },
  { name: 'videos', maxCount: 2 },
]);

// Public routes
router.get('/', productController.getAllProducts);
router.get('/:id', productController.getProductById);

// Admin routes
router.post('/', authAdmin, productMediaUpload, productController.createProduct);
router.put('/:id', authAdmin, productMediaUpload, productController.updateProduct);
router.delete('/:id', authAdmin, productController.deleteProduct);

module.exports = router;
