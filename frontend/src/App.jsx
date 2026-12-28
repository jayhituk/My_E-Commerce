import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import UserLogin from "./pages/UserLogin";
import UserRegister from "./pages/UserRegister";

import AdminProductForm from "./pages/AdminProductForm";
import UserProfile from "./pages/UserProfile";
import AdminOrders from "./pages/AdminOrders";
import AdminUsersPage from "./pages/AdminUsersPage";

import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import MyOrders from "./pages/MyOrders";
import OrderTracking from "./pages/OrderTracking";
import OrderBill from "./pages/OrderBill";
import OAuthSuccess from "./pages/OAuthSuccess";
import ForgotPassword from "./pages/ForgotPassword";


function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/oauth-success" element={<OAuthSuccess />} />
          <Route path="/login" element={<UserLogin />} />
          <Route path="/admin/login" element={<UserLogin />} />
          <Route path="/register" element={<UserRegister />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ForgotPassword />} />
          <Route path="/profile" element={<UserProfile />} />

          {/* Products & Cart */}
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />

          {/* Customer Orders */}
          <Route path="/orders" element={<MyOrders />} />
          <Route path="/order-tracking/:id" element={<OrderTracking />} />
          <Route path="/order-bill/:id" element={<OrderBill />} />

          {/* Admin */}

          <Route path="/admin/products/new" element={<AdminProductForm />} />
          <Route path="/admin/products/edit/:id" element={<AdminProductForm />} />
          <Route path="/admin/orders" element={<AdminOrders />} />
          <Route path="/admin/users" element={<AdminUsersPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
