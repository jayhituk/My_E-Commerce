const jwt = require("jsonwebtoken");
const adminModel = require("../models/AdminModel");

// 1. Check karo ki valid Admin logged in hai
const authAdmin = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    const token =
      authHeader && authHeader.startsWith("Bearer ")
        ? authHeader.split(" ")[1]
        : null;

    if (!token) {
      return res.status(401).json({ message: "Unauthorized: Token missing" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (decoded.type !== "admin") {
      return res.status(403).json({ message: "Forbidden: Admin access only" });
    }

    const admin = await adminModel.findById(decoded._id);
    if (!admin || !admin.isActive || admin.isBlocked) {
      return res.status(403).json({
        message: "Admin account not found, blocked, or deactivated",
      });
    }

    req.admin = admin;
    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};

// 2. Check karo ki logged-in Admin ka role 'superadmin' hai
const requireSuperAdmin = (req, res, next) => {
  if (!req.admin || req.admin.role !== "superadmin") {
    return res.status(403).json({
      message: "Forbidden: Only superadmin can perform this action",
    });
  }
  next();
};

module.exports = { authAdmin, requireSuperAdmin };
