const { validationResult } = require("express-validator");
const jwt = require("jsonwebtoken"); // <-- ye missing tha
const userModel = require("../models/userModel");
const sendEmail = require("../utils/sendEmail");

const normalizeEmail = (email) =>
  typeof email === "string" ? email.trim().toLowerCase() : "";

const baseCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
  path: "/",
};

const cookieOptions = {
  ...baseCookieOptions,
  maxAge: 24 * 60 * 60 * 1000, // 1 din
};

const refreshCookieOptions = {
  ...baseCookieOptions,
  maxAge: 7 * 24 * 60 * 60 * 1000, // 7 din
};

module.exports.registerUser = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { fullName, password, PhoneNumber } = req.body;
    const email = normalizeEmail(req.body.email);

    if (!fullName?.firstname || !email || !password || !PhoneNumber) {
      return res.status(400).json({
        message: "Name, email, phone number and password are required.",
      });
    }

    const existingUser = await userModel.findOne({ email });
    if (existingUser) {
      return res
        .status(409)
        .json({ message: "User already exists with this email" });
    }

    const hashedPassword = await userModel.hashPassword(password);

    // Generate 6-digit OTP and set 10-minute expiry
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpiry = new Date(Date.now() + 10 * 60 * 1000);

    const user = await userModel.create({
      fullName: {
        firstname: fullName.firstname,
        lastname: fullName.lastname,
      },
      email,
      password: hashedPassword,
      PhoneNumber: PhoneNumber,
      otp,
      otpExpiry,
      isVerified: false,
    });

    const message = `
      Welcome to JKStore, ${fullName.firstname}! Thank you for registering with us.
      Your OTP for JKStore registration is: ${otp}
      This OTP is valid for 10 minutes.
    `;

    await sendEmail(
      email,
      "Welcome to JKStore - Your OTP for Registration",
      message,
    );

    const userResponse = user.toObject();
    delete userResponse.password;
    delete userResponse.otp;
    delete userResponse.otpExpiry;

    // OTP verify hone se pehle token return nahi karna hai
    return res.status(201).json({
      message: "User registered successfully. Please verify your OTP.",
      needsVerification: true,
      user: userResponse,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message || "Server error" });
  }
};

module.exports.loginUser = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const email = normalizeEmail(req.body.email);
    const { password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password are required" });
    }

    const user = await userModel
      .findOne({ email })
      .select("+password +isVerified");
    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    // Pehle password check karo
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    if (user.isBlocked) {
      return res.status(403).json({
        success: false,
        message: "Your account has been blocked. Please contact Customer Care.",
      });
    }

    // Agar verified nahi hai toh naya OTP generate, save aur send karo
    if (!user.isVerified) {
      const otp = Math.floor(100000 + Math.random() * 900000).toString();
      const otpExpiry = new Date(Date.now() + 10 * 60 * 1000);

      user.otp = otp;
      user.otpExpiry = otpExpiry;
      await user.save({ validateModifiedOnly: true });

      const firstName =
        user.fullName?.firstname || user.fullname?.firstname || "User";
      const message = `
                    Welcome back to JKStore, ${firstName}!
                    Your new OTP for account verification is: ${otp}
                    This OTP is valid for 10 minutes.
                `;

      await sendEmail(email, "JKStore - Verify Your Account (OTP)", message);

      return res.status(403).json({
        message: "Account not verified. A new OTP has been sent to your email.",
        needsVerification: true,
      });
    }

    // Verified user: token generate karo, cookie set karo, aur safe user data bhejo
    const accessToken = user.generateAuthToken();
    const refreshToken = user.generateRefreshToken();

    user.refreshToken = refreshToken;
    await user.save({ validateModifiedOnly: true });

    res.cookie("refreshToken", refreshToken, refreshCookieOptions);

    const resUser = user.toObject();
    delete resUser.password;
    delete resUser.otp;
    delete resUser.otpExpiry;
    delete resUser.refreshToken;

    return res.status(200).json({
      message: "Login successful",
      token: accessToken, // frontend ka existing code break nahi hoga
      user: resUser,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message || "Server error" });
  }
};

module.exports.verifyOtp = async (req, res) => {
  try {
    const email = normalizeEmail(req.body.email);
    const phone =
      typeof req.body.phone === "string"
        ? req.body.phone.trim()
        : req.body.phone;
    const { otp } = req.body;

    if ((!email && !phone) || !otp) {
      return res
        .status(400)
        .json({ message: "Email/phone and OTP are required" });
    }

    const query = email ? { email } : { PhoneNumber: phone };
    const user = await userModel.findOne(query).select("+otp +otpExpiry");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (!user.otp || user.otp !== otp.toString().trim()) {
      return res.status(400).json({ message: "Invalid OTP" });
    }

    if (!user.otpExpiry || user.otpExpiry < new Date()) {
      return res.status(400).json({ message: "OTP has expired" });
    }

    // Tokens generate karo
    const accessToken = user.generateAuthToken();
    const refreshToken = user.generateRefreshToken();

    // User verify karo, OTP clear karo aur refreshToken DB me save karo
    user.isVerified = true;
    user.otp = undefined;
    user.otpExpiry = undefined;
    user.refreshToken = refreshToken;
    await user.save({ validateModifiedOnly: true });

    // Cookies set karo
    res.cookie("refreshToken", refreshToken, refreshCookieOptions);

    const userResponse = user.toObject();
    delete userResponse.password;
    delete userResponse.otp;
    delete userResponse.otpExpiry;
    delete userResponse.refreshToken;

    return res.status(200).json({
      message: "Verified successfully",
      token: accessToken,
      user: userResponse,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message || "Server error" });
  }
};

module.exports.sendOtp = async (req, res) => {
  try {
    const phone =
      typeof req.body.phone === "string"
        ? req.body.phone.trim()
        : req.body.phone;
    if (!phone || phone.length < 10) {
      return res
        .status(400)
        .json({ message: "Valid WhatsApp number is required" });
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpiry = new Date(Date.now() + 10 * 60 * 1000);

    let user = await userModel.findOne({ PhoneNumber: phone });
    if (!user) {
      user = await userModel.create({
        PhoneNumber: phone,
        otp,
        otpExpiry,
        isVerified: false,
      });
    } else {
      user.otp = otp;
      user.otpExpiry = otpExpiry;
      await user.save({ validateModifiedOnly: true });
    }

    // Testing ke liye backend console me OTP dikhega
    console.log(`WhatsApp OTP for ${phone}: ${otp}`);

    return res.status(200).json({ message: "OTP sent successfully" });
  } catch (error) {
    return res.status(500).json({ message: error.message || "Server error" });
  }
};

module.exports.forgotPassword = async (req, res) => {
  try {
    const email = normalizeEmail(req.body.email);
    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    const user = await userModel.findOne({ email });
    if (!user) {
      return res
        .status(404)
        .json({ message: "No account found with this email" });
    }
    if (user.isBlocked) {
      return res.status(403).json({
        success: false,
        message: "Your account has been blocked.",
      });
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    user.otp = otp;
    user.otpExpiry = new Date(Date.now() + 10 * 60 * 1000);
    await user.save({ validateModifiedOnly: true });

    await sendEmail(
      email,
      "JKStore - Password Reset OTP",
      `Your password reset OTP is: ${otp}\nThis OTP is valid for 10 minutes.`,
    );

    return res.status(200).json({ message: "Reset OTP sent to your email" });
  } catch (error) {
    return res.status(500).json({ message: error.message || "Server error" });
  }
};

module.exports.resetPassword = async (req, res) => {
  try {
    const email = normalizeEmail(req.body.email);
    const { otp, newPassword } = req.body;
    if (!email || !otp || !newPassword) {
      return res
        .status(400)
        .json({ message: "Email, OTP and new password are required" });
    }

    const user = await userModel
      .findOne({ email })
      .select("+otp +otpExpiry +password");
    if (!user) {
      return res
        .status(404)
        .json({ message: "No account found with this email" });
    }
    if (user.isBlocked) {
      return res.status(403).json({
        success: false,
        message: "Your account has been blocked.",
      });
    }

    if (
      !user.otp ||
      user.otp !== otp.toString().trim() ||
      !user.otpExpiry ||
      user.otpExpiry < new Date()
    ) {
      return res.status(400).json({ message: "Invalid or expired OTP" });
    }

    const hashedPassword = await userModel.hashPassword(newPassword);
    user.password = hashedPassword;
    user.otp = undefined;
    user.otpExpiry = undefined;
    await user.save({ validateModifiedOnly: true });

    return res
      .status(200)
      .json({ message: "Password reset successful! Ab login karein." });
  } catch (error) {
    return res.status(500).json({ message: error.message || "Server error" });
  }
};

module.exports.getProfile = async (req, res) => {
  try {
    const userId = req.user?._id || req.user;

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const user = await userModel.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json({ user });
  } catch (error) {
    return res.status(500).json({ message: error.message || "Server error" });
  }
};

module.exports.updateProfile = async (req, res) => {
  try {
    const userId = req.user?._id || req.user;
    const { firstname, lastname, PhoneNumber } = req.body;

    const user = await userModel.findById(userId);
    if (!user)
      return res
        .status(404)
        .json({ success: false, message: "User not found" });

    if (firstname?.trim()) user.fullName.firstname = firstname.trim();
    if (typeof lastname === "string") user.fullName.lastname = lastname.trim();
    if (PhoneNumber?.trim()) user.PhoneNumber = PhoneNumber.trim();

    await user.save({ validateModifiedOnly: true });
    return res
      .status(200)
      .json({ success: true, message: "Profile updated", data: user });
  } catch (err) {
    return res.status(400).json({ success: false, message: err.message });
  }
};

module.exports.addAddress = async (req, res) => {
  try {
    const userId = req.user?._id || req.user;
    const user = await userModel.findById(userId);
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }

    if (!Array.isArray(user.addresses)) {
      user.addresses = [];
    }

    const newAddress = { ...req.body };
    if (newAddress.isDefault || user.addresses.length === 0) {
      user.addresses.forEach((a) => (a.isDefault = false));
      newAddress.isDefault = true;
    }

    user.addresses.push(newAddress);
    await user.save({ validateModifiedOnly: true });

    return res.status(201).json({
      success: true,
      message: "Address added",
      data: user,
    });
  } catch (err) {
    return res.status(400).json({ success: false, message: err.message });
  }
};

module.exports.updateAddress = async (req, res) => {
  try {
    const userId = req.user?._id || req.user;
    const user = await userModel.findById(userId);
    const addr = user?.addresses.id(req.params.addressId);
    if (!addr)
      return res
        .status(404)
        .json({ success: false, message: "Address not found" });

    const fields = [
      "label",
      "recipientName",
      "recipientPhone",
      "street",
      "landmark",
      "city",
      "state",
      "pincode",
    ];

    fields.forEach((f) => {
      if (req.body[f] !== undefined) addr[f] = req.body[f];
    });

    if (req.body.isDefault) {
      user.addresses.forEach((a) => (a.isDefault = false));
      addr.isDefault = true;
    }

    await user.save({ validateModifiedOnly: true });
    return res
      .status(200)
      .json({ success: true, message: "Address updated", data: user });
  } catch (err) {
    return res.status(400).json({ success: false, message: err.message });
  }
};

module.exports.deleteAddress = async (req, res) => {
  try {
    const userId = req.user?._id || req.user;
    const user = await userModel.findById(userId);
    if (!user)
      return res
        .status(404)
        .json({ success: false, message: "User not found" });

    user.addresses = user.addresses.filter(
      (a) => a._id.toString() !== req.params.addressId,
    );
    if (user.addresses.length > 0 && !user.addresses.some((a) => a.isDefault)) {
      user.addresses[0].isDefault = true;
    }

    await user.save({ validateModifiedOnly: true });
    return res
      .status(200)
      .json({ success: true, message: "Address deleted", data: user });
  } catch (err) {
    return res.status(400).json({ success: false, message: err.message });
  }
};
module.exports.logoutUser = async (req, res) => {
  try {
    const incomingRefreshToken = req.cookies?.refreshToken;
    if (incomingRefreshToken) {
      await userModel.findOneAndUpdate(
        { refreshToken: incomingRefreshToken },
        { $unset: { refreshToken: 1 } },
      );
    }

    res.clearCookie("refreshToken", baseCookieOptions);
    res.clearCookie("token", baseCookieOptions);

    return res.status(200).json({ message: "Logged out successfully" });
  } catch (error) {
    return res.status(500).json({ message: error.message || "Server error" });
  }
};

module.exports.refreshAccessToken = async (req, res) => {
  try {
    const incomingRefreshToken = req.cookies?.refreshToken;
    if (!incomingRefreshToken) {
      return res.status(401).json({ message: "Refresh token missing" });
    }

    const decoded = jwt.verify(
      incomingRefreshToken,
      process.env.REFRESH_TOKEN_SECRET,
    );

    const user = await userModel.findById(decoded._id).select("+refreshToken");

    if (!user || user.refreshToken !== incomingRefreshToken) {
      return res.status(403).json({ message: "Invalid refresh token" });
    }
    if (user.isBlocked) {
      return res
        .status(403)
        .json({ message: "Your account has been blocked." });
    }

    const newAccessToken = user.generateAuthToken();
    return res.status(200).json({ token: newAccessToken });
  } catch (error) {
    return res
      .status(403)
      .json({ message: "Refresh token expired or invalid" });
  }
};
