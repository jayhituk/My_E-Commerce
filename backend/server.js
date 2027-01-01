const dotenv = require("dotenv");
dotenv.config();
const express = require("express");
const passport = require("passport");
require("./config/passport");
const cors = require("cors");
const connectToDb = require("./config/db/db");
const cookieParser = require("cookie-parser");

const userRoutes = require("./routes/UserRoutes");
const categoryRoutes = require("./routes/categoryRoutes");
const adminRoutes = require("./routes/adminRoutes");
const productRoutes = require("./routes/productRoutes");
const cartRoutes = require("./routes/cartRoutes");
const orderRoutes = require("./routes/orderRoutes");
const addressRoutes = require("./routes/addressRoutes");
const authRoutes = require("./routes/authRoutes");
const paymentRoutes = require("./routes/paymentRoutes");
const adminCustomerRoutes = require("./routes/adminCustomer.routes");

const app = express();
const PORT = process.env.PORT || 4000;

const allowedOrigins = (process.env.FRONTEND_URL || "http://localhost:5173")
  .split(",")
  .map((url) => url.trim().replace(/\/$/, ""));

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);


app.set("trust proxy", 1); // Vercel / reverse proxy par secure cookies ke liye
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(passport.initialize());;

// Optional health check (DB connect se pehle taaki fast respond kare)
app.get("/api", (req, res) => {
  res.json({ status: "Backend is running" });
});

// Ensure DB is connected on Vercel cold starts
app.use(async (req, res, next) => {
  try {
    await connectToDb();
    next();
  } catch (err) {
    res.status(500).json({ message: "Database connection failed" });
  }
});

// Routes mount karein (sab /api ke andar)
app.use("/api/users", userRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/admin", adminCustomerRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);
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
