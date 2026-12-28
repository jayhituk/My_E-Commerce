const jwt = require("jsonwebtoken");
const user = require("../models/userModel");

const protectUser = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Not authorized" });
  }

  try {
    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await user.findById(decoded._id).select("-password");

    if (!req.user) {
      return res.status(401).json({ message: "Not authorized" });
    }
    if (req.user.isBlocked) {
      return res.status(403).json({
        message: "Your account has been blocked. Please contact customer care.",
      });
    }

    return next();
  } catch (err) {
    return res.status(401).json({ message: "Not authorized" });
  }
};

module.exports = { protectUser };
