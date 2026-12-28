import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  ShoppingCart,
  CircleUserRound,
  Package,
  ShieldUser,
  LogOut,
  User,
  ShieldCheck,
  Plus,
} from "lucide-react";
import logo from "../assets/logo.png";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === "/";

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav
      className={`z-50 transition-colors duration-300 ${
        isHome
          ? "absolute top-0 inset-x-0 bg-black/10 backdrop-blur-sm border-b border-[#e8dec8]/20"
          : "sticky top-0 bg-[#0b0908]/95 backdrop-blur border-b border-[#e8dec8]/20"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 h-20 flex items-center justify-between">
        {/* Brand */}
        <Link
          to="/"
          className="flex items-center gap-2.5 font-luxury text-2xl text-[#f5f0e6] tracking-wide hover:text-[#e8dec8] transition"
        >
          <img
            src={logo}
            alt="JK Gift Store"
            className="h-9 w-9 rounded-full object-cover border border-[#e8dec8]/30"
          />
          <span>JK Gift Store</span>
        </Link>

        {/* Right Actions */}
        <div className="flex items-center gap-5">
          {isAdmin ? (
            <>
              <span className="hidden sm:inline-flex items-center gap-1 text-[11px] uppercase tracking-wider font-medium border border-[#e8dec8]/30 bg-[#e8dec8]/10 text-[#e8dec8] px-2.5 py-1 rounded-full">
                <ShieldCheck className="w-3.5 h-3.5" />
                Admin
              </span>
              <Link
                to="/admin/products/new"
                className="inline-flex items-center gap-1.5 bg-[#efe9dc] text-[#0b0908] text-xs sm:text-sm font-medium px-3.5 py-1.5 rounded-sm hover:bg-white transition"
              >
                <Plus className="w-4 h-4" />
                Add Product
              </Link>
              <Link
                to="/admin/orders"
                className="text-sm text-[#e8dec8] hover:text-white transition"
              >
                Orders
              </Link>
              <button
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 text-sm text-[#b6aa96] hover:text-white transition cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </>
          ) : (
            <>
              <Link
                to="/cart"
                className="inline-flex items-center gap-1.5 text-sm text-[#e8dec8] hover:text-white transition"
              >
                <ShoppingCart className="w-4 h-4" />
                <span className="hidden sm:inline">Cart</span>
              </Link>

              {user ? (
                <>
                  <Link
                    to="/orders"
                    className="inline-flex items-center gap-1.5 text-sm text-[#e8dec8] hover:text-white transition"
                  >
                    <Package className="w-4 h-4" />
                    Orders
                  </Link>

                  <Link
                    to="/profile"
                    className="inline-flex items-center gap-1.5 text-sm text-[#e8dec8] hover:text-white transition"
                  >
                    <CircleUserRound className="w-4 h-4" />
                    Profile
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="inline-flex items-center gap-1.5 text-sm text-[#b6aa96] hover:text-white transition cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                    <span className="hidden sm:inline">Logout</span>
                  </button>
                </>
              ) : (
                <Link
                  to="/login"
                  className="inline-flex items-center gap-1.5 text-sm text-[#e8dec8] hover:text-white transition"
                >
                  <User className="w-4 h-4" />
                  <span>Account</span>
                </Link>
              )}
              <Link
                to="/admin/login"
                className="inline-flex items-center gap-1.5 text-sm text-[#e8dec8] hover:text-white transition"
              >
                <ShieldUser className="w-4 h-4" />
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
