const express = require('express');
const router = express.Router();
const orderController = require('../controller/orderController');
const { protectUser } = require('../middleware/authmiddleware');
const { authAdmin } = require('../middleware/adminMiddleware');

// Admin routes (upar rakho taaki '/:id' ke saath clash na ho)
router.get('/admin/all', authAdmin, orderController.getAllOrders);
router.put('/admin/:id/status', authAdmin, orderController.updateOrderStatus);

// User routes
router.post('/place', protectUser, orderController.placeOrder);
router.get('/my', protectUser, orderController.getMyOrders);
router.get('/:id', protectUser, orderController.getOrderById);
router.get('/admin/all', authAdmin, orderController.getAllOrders);
router.put('/admin/:id/status', authAdmin, orderController.updateOrderStatus);



module.exports = router;
