const express = require('express');
const router = express.Router();
const paymentController = require('../controller/paymentController');
const {protectUser} = require('../middleware/authmiddleware'); // exact wahi import jo orderRoutes/cartRoutes me hai

router.post('/create-order', protectUser, paymentController.createOrder);
router.post('/verify', protectUser, paymentController.verifyPayment);

module.exports = router;
