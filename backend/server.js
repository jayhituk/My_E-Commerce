const dotenv = require("dotenv");
dotenv.config();
const express = require("express");
const passport = require("passport");
require("./config/passport");
const cors = require("cors");
const connectToDb = require("./config/db/db");

const userRoutes = require("./routes/UserRoutes");
const categoryRoutes = require("./routes/categoryRoutes");
const adminRoutes = require("./routes/adminRoutes");
const productRoutes = require("./routes/productRoutes");
const cardRoutes = require("./routes/cartRoutes");
const orderRoutes = require("./routes/orderRoutes");
const addressRoutes = require("./routes/addressRoutes");
const authRoutes = require("./routes/authRoutes");
const paymentRoutes = require("./routes/paymentRoutes");
const adminCustomerRoutes = require("./routes/adminCustomer.routes");

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(passport.initialize());

// Ensure DB is connected on Vercel cold starts
app.use(async (req, res, next) => {
  try {
    await connectToDb();
    next();
  } catch (err) {
    res.status(500).json({ message: "Database connection failed" });
  }
});

// Optional health check
app.get("/api", (req, res) => {
  res.json({ status: "Backend is running" });
});

// Routes mount karein (sab /api ke andar)
app.use("/api/users", userRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/admin", adminCustomerRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/products", productRoutes);
app.use("/api/cart", cardRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/address", addressRoutes);
app.use("/api/payment", paymentRoutes);

// Local development ke liye server start
if (require.main === module) {
  connectToDb().then(() => {
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  });
}

// Vercel ke liye export
module.exports = app;
