const adminModel = require("../models/AdminModel");
const userModel = require("../models/userModel");
const sendEmail = require("../utils/sendEmail");

const unifiedLogin = async (req, res) => {
  try {
    const email = (req.body.email || "").trim().toLowerCase();
    const { password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required.",
      });
    }

    // 1. Pehle Admin collection check karein
    let account = await adminModel
      .findOne({ email })
      .select("+password +isVerified");
    let type = "admin";

    // 2. Agar Admin nahi mila, to User collection check karein
    if (!account) {
      account = await userModel
        .findOne({ email })
        .select("+password +isVerified");
      type = "user";
    }

    if (!account) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    // 3. Block / Active check
    if (account.isBlocked) {
      return res.status(403).json({
        success: false,
        message: "Your account has been blocked. Please contact customer care.",
      });
    }

    if (type === "admin" && !account.isActive) {
      return res.status(403).json({
        success: false,
        message: "Admin account is deactivated.",
      });
    }

    // 4. Password verify karein (model ka existing comparePassword method)
    const isMatch = await account.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    // 5. Email verification (OTP) check
    if (!account.isVerified) {
      const otp = Math.floor(100000 + Math.random() * 900000).toString();
      account.otp = otp;
      account.otpExpiry = new Date(Date.now() + 10 * 60 * 1000);
      await account.save();

      const label = type === "admin" ? "JKStore Admin" : "JKStore";
      await sendEmail(
        email,
        `${label} - Verify Your Account (OTP)`,
        `Your verification OTP is: ${otp}\nThis OTP is valid for 10 minutes.`
      );

      return res.status(403).json({
        success: false,
        needsVerification: true,
        role: account.role || type,
        type,
        message: "Account not verified. A new OTP has been sent to your email.",
      });
    }

    // 6. Existing generateAuthToken() use karein (authAdmin & protectUser dono compatible)
    const token = account.generateAuthToken();
    const safeData = account.toObject();
    delete safeData.password;
    delete safeData.otp;
    delete safeData.otpExpiry;

    return res.status(200).json({
      success: true,
      message: `${type === "admin" ? "Admin" : "User"} login successful.`,
      token,
      type, // "admin" | "user"
      role: account.role || type, // "superadmin" | "admin" | "manager" | "user"
      ...(type === "admin" ? { admin: safeData } : { user: safeData }),
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Login failed. Please try again.",
    });
  }
};

module.exports = { unifiedLogin };
