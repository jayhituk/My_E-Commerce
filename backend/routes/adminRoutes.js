const express = require('express');
const router = express.Router();
const { unifiedLogin } = require('../controller/authController');
const { verifyOtp } = require('../controller/user.controller');
const { authAdmin } = require('../middleware/adminMiddleware');

// Unified userModel wale controllers reuse karein
router.post('/login', unifiedLogin);
router.post('/verify-otp', verifyOtp);

router.get('/profile', authAdmin, (req, res) => {
  return res.status(200).json({
    success: true,
    admin: req.admin,
  });
});

module.exports = router;
