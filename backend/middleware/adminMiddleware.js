const jwt = require("jsonwebtoken");
const userModel = require("../models/userModel");

const ADMIN_ROLES = ["superadmin", "admin", "manager"];

// 1. Check karo ki valid Admin (superadmin, admin, ya manager) logged in hai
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

    const admin = await userModel.findById(decoded._id);
    if (!admin) {
      return res.status(403).json({ message: "Admin account not found" });
    }

    const role = (admin.role || "").toLowerCase();

    // Check role in userModel (authController.js ke ADMIN_ROLES ke saath synced)
    if (!ADMIN_ROLES.includes(role)) {
      return res.status(403).json({ message: "Forbidden: Admin access only" });
    }

    if (admin.isBlocked || admin.isActive === false) {
      return res.status(403).json({
        message: "Admin account is blocked or deactivated",
      });
    }

    req.admin = admin;
    req.user = admin;
    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};

// 2. Check karo ki logged-in Admin ka role 'superadmin' hai
const requireSuperAdmin = (req, res, next) => {
  if (!req.admin || (req.admin.role || "").toLowerCase() !== "superadmin") {
    return res.status(403).json({
      message: "Forbidden: Only superadmin can perform this action",
    });
  }
  next();
};

module.exports = { authAdmin, requireSuperAdmin };
