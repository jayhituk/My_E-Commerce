const express = require('express');
const router = express.Router();
const categoryController = require('../controller/categoryController');
const upload = require('../middleware/upload');
const { authAdmin } = require('../middleware/adminMiddleware');

// Public route
router.get('/', categoryController.getAllCategories);

// Admin routes
router.post('/', authAdmin, upload.single('image'), categoryController.createCategory);
router.put('/:id', authAdmin, upload.single('image'), categoryController.updateCategory);
router.delete('/:id', authAdmin, categoryController.deleteCategory);

module.exports = router;
