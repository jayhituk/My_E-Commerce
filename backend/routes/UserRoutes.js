const express = require("express");
const Router = express.Router();
const { protectUser } = require("../middleware/authmiddleware");
const {
  loginUser,
  registerUser,
  verifyOtp,
  sendOtp,
  forgotPassword,
  resetPassword,
  getProfile,
  updateProfile,
  addAddress,
  updateAddress,
  deleteAddress,
  logoutUser,
  refreshAccessToken, // <-- ye add karein
} = require("../controller/user.controller");
const { getAllProducts } = require("../controller/productController");

Router.post("/register", registerUser);
Router.post("/login", loginUser);
Router.post("/verify-otp", verifyOtp);
Router.post("/send-otp", sendOtp);
Router.post("/forgot-password", forgotPassword);
Router.post("/reset-password", resetPassword);
Router.post("/logout", logoutUser); // <-- protectUser hata diya
Router.post("/refresh-token", refreshAccessToken);

Router.get("/profile", protectUser, getProfile);
Router.get("/products", protectUser, getAllProducts);
Router.put("/profile", protectUser, updateProfile);
Router.post("/addresses", protectUser, addAddress);
Router.put("/addresses/:addressId", protectUser, updateAddress);
Router.delete("/addresses/:addressId", protectUser, deleteAddress);

module.exports = Router;
