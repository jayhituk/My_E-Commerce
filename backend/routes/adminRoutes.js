const express = require('express');
const router = express.Router();
const adminController = require('../controller/adminController');
const { authAdmin, requireSuperAdmin } = require('../middleware/adminMiddleware');

// Public routes
router.post('/login', adminController.loginAdmin);
router.post('/verify-otp', adminController.verifyAdminOtp);

// Protected route: sirf logged-in admin apna profile dekh sakta hai
router.get('/profile', authAdmin, adminController.getAdminProfile);

// Superadmin-only route: naya admin sirf superadmin bana sakta hai
router.post('/register', authAdmin, requireSuperAdmin, adminController.registerAdmin);


module.exports = router;
