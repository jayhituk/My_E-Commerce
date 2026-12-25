const express = require('express');
const Router = express.Router();
const { protectUser } = require('../middleware/authmiddleware');
const {
  loginUser,
  registerUser,
  verifyOtp,
  sendOtp,
  forgotPassword,
    resetPassword,
  getProfile,
} = require('../controller/user.controller');
const { getAllProducts } = require('../controller/productController');

Router.post('/register', registerUser);
Router.post('/login', loginUser);
Router.post('/verify-otp', verifyOtp);
Router.post('/send-otp', sendOtp);
Router.post('/forgot-password', forgotPassword);
Router.post('/reset-password', resetPassword);

Router.get('/profile', protectUser, getProfile);
Router.get('/products', protectUser, getAllProducts);

module.exports = Router;
