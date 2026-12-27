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

connectToDb();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(passport.initialize());

// Routes mount karein
app.use("/users", userRoutes);
app.use("/admin", adminRoutes);
app.use("/api/auth", authRoutes);
app.use("/categories", categoryRoutes);
app.use("/products", productRoutes);
app.use("/cart", cardRoutes);
app.use("/orders", orderRoutes);
app.use("/address", addressRoutes);
app.use("/payment", paymentRoutes);
app.use("/admin/customers", adminCustomerRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
