const userModel = require("../models/userModel");
const sendEmail = require("../utils/sendEmail");

const ADMIN_ROLES = ["superadmin", "admin", "manager"];
const refreshCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
  maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days (testing ke liye 1d ho toh 24 * 60 * 60 * 1000)
  path: "/",
};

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

    // 1. User collection me hi Admin aur User dono search karein
    const account = await userModel
      .findOne({ email })
      .select("+password +isVerified");

    if (!account) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    // 2. Pehle password verify karein
    const isMatch = await account.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    // 3. Role ke basis par type decide karein
    const role = (account.role || "user").toLowerCase();
    const type = ADMIN_ROLES.includes(role) ? "admin" : "user";

    // 4. Block / Active check
    if (account.isBlocked) {
      return res.status(403).json({
        success: false,
        message: "Your account has been blocked. Please contact customer care.",
      });
    }

    if (type === "admin" && account.isActive === false) {
      return res.status(403).json({
        success: false,
        message: "Admin account is deactivated.",
      });
    }

    // 5. Email verification (OTP) check
    if (!account.isVerified) {
      const otp = Math.floor(100000 + Math.random() * 900000).toString();
      account.otp = otp;
      account.otpExpiry = new Date(Date.now() + 10 * 60 * 1000);
      await account.save({ validateModifiedOnly: true });

      const label = type === "admin" ? "JKStore Admin" : "JKStore";
      await sendEmail(
        email,
        `${label} - Verify Your Account (OTP)`,
        `Your verification OTP is: ${otp}\nThis OTP is valid for 10 minutes.`,
      );

      return res.status(403).json({
        success: false,
        needsVerification: true,
        role,
        type,
        message: "Account not verified. A new OTP has been sent to your email.",
      });
    }

    // 6. Access + Refresh Token generate karein
    const token = account.generateAuthToken();
    const refreshToken = account.generateRefreshToken();

    account.refreshToken = refreshToken;
    await account.save({ validateModifiedOnly: true });

    res.cookie("refreshToken", refreshToken, refreshCookieOptions);

    const safeData = account.toObject();
    delete safeData.password;
    delete safeData.otp;
    delete safeData.otpExpiry;
    delete safeData.refreshToken;

    return res.status(200).json({
      success: true,
      message: `${type === "admin" ? "Admin" : "User"} login successful.`,
      token,
      type, // "admin" | "user"
      role, // "superadmin" | "admin" | "manager" | "user"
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
