const mongoose = require("mongoose");
const bcrypt = require("bcryptjs"); // ya 'bcrypt' jo aap userModel me use kar rahe ho
const jwt = require("jsonwebtoken");

const adminSchema = new mongoose.Schema(
  {
    fullName: {
      firstname: {
        type: String,
        required: true,
        trim: true,
      },
      lastname: {
        type: String,
        trim: true,
      },
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
      select: false,
    },
    PhoneNumber: {
      type: String,
      trim: true,
    },
    role: {
      type: String,
      enum: ["superadmin", "admin", "manager"],
      default: "admin",
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    otp: {
      type: String,
      select: false,
    },
    otpExpiry: {
      type: Date,
      select: false,
    },
    isBlocked: {
      type: Boolean,
      default: false,
    },

    isVerified: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true },
);

adminSchema.methods.generateAuthToken = function () {
  return jwt.sign(
    { _id: this._id, role: this.role, type: "admin" },
    process.env.JWT_SECRET,
    { expiresIn: "24h" },
  );
};

adminSchema.methods.comparePassword = async function (password) {
  return await bcrypt.compare(password, this.password);
};

adminSchema.statics.hashPassword = async function (password) {
  return await bcrypt.hash(password, 10);
};

module.exports = mongoose.model("Admin", adminSchema);
