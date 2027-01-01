const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const ADMIN_ROLES = ["superadmin", "admin", "manager"];

const userSchema = new mongoose.Schema({
  fullName: {
    firstname: {
      type: String,
      trim: true,
      minlength: [3, "First name must be at least 3 characters long"],
      required: function () {
        // Google ya phone-only OTP signup me optional rahe
        return !this.googleId && Boolean(this.password);
      },
    },
    lastname: {
      type: String,
      trim: true,
      default: "",
    },
  },
  PhoneNumber: {
    type: String,
    trim: true,
    minlength: [10, "Phone number must be at least 10 characters long"],
    required: function () {
      // Google signup me phone number baad me add ho sakta hai
      return !this.googleId;
    },
  },
  email: {
    type: String,
    trim: true,
    lowercase: true,
    unique: true,
    sparse: true, // Phone-only OTP users ke liye duplicate null error nahi aayega
    minlength: [5, "Email must be at least 5 characters long"],
    required: function () {
      return !this.PhoneNumber;
    },
  },
  password: {
    type: String,
    select: false,
    required: function () {
      // Google users ke paas password nahi hota
      return !this.googleId;
    },
  },
  googleId: {
    type: String,
    unique: true,
    sparse: true,
  },
  role: {
    type: String,
    enum: ["user", "admin", "superadmin", "manager"],
    default: "user",
  },
  otp: {
    type: String,
    select: false,
  },
  otpExpiry: {
    type: Date,
    select: false,
  },
  refreshToken: {
    type: String,
    select: false,
  },
  isVerified: {
    type: Boolean,
    default: false,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
  isBlocked: {
    type: Boolean,
    default: false,
  },
  addresses: [
    {
      label: { type: String, enum: ["Home", "Work", "Other"], default: "Home" },
      recipientName: { type: String, required: true, trim: true },
      recipientPhone: { type: String, required: true, trim: true },
      street: { type: String, required: true, trim: true },
      landmark: { type: String, default: "", trim: true },
      city: { type: String, required: true, trim: true },
      state: { type: String, default: "" },
      pincode: { type: String, required: true, trim: true },
      isDefault: { type: Boolean, default: false },
    },
  ],
});


// Short-lived Access Token
userSchema.methods.generateAuthToken = function () {
  const role = this.role || "user";
  const type = ADMIN_ROLES.includes(role) ? "admin" : "user";

  return jwt.sign(
    { _id: this._id, role, type },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || "1m" }
  );
};

// Long-lived Refresh Token
userSchema.methods.generateRefreshToken = function () {
  const role = this.role || "user";
  const type = ADMIN_ROLES.includes(role) ? "admin" : "user";

  return jwt.sign(
    { _id: this._id, role, type },
    process.env.REFRESH_TOKEN_SECRET,
    { expiresIn: process.env.REFRESH_TOKEN_EXPIRES_IN || "7d" }
  );
};


userSchema.methods.comparePassword = async function (password) {
  if (!this.password) return false;
  return await bcrypt.compare(password, this.password);
};

userSchema.statics.hashPassword = async function (password) {
  const salt = await bcrypt.genSalt(10);
  return await bcrypt.hash(password, salt);
};

module.exports = mongoose.model("user", userSchema);
