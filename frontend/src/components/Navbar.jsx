import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  ShoppingCart,
  CircleUserRound,
  Package,
  LogOut,
  User,
  Users,
  ShieldCheck,
  Plus,
  Menu,
  X,
} from "lucide-react";
import logo from "../assets/logo.png";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === "/";
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    setMenuOpen(false);
    logout();
    navigate("/");
  };

  const closeMenu = () => setMenuOpen(false);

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
          onClick={closeMenu}
          className="flex items-center gap-2.5 font-luxury text-2xl text-[#f5f0e6] tracking-wide hover:text-[#e8dec8] transition"
        >
          <img
            src={logo}
            alt="JK Gift Store"
            className="h-9 w-9 rounded-full object-cover border border-[#e8dec8]/30"
          />
          <span>JK Gift Store</span>
        </Link>

        {/* Right Side: Three-line Menu */}
        <div className="relative flex items-center gap-3">
          {isAdmin && (
            <span className="hidden sm:inline-flex items-center gap-1 text-[11px] uppercase tracking-wider font-medium border border-[#e8dec8]/30 bg-[#e8dec8]/10 text-[#e8dec8] px-2.5 py-1 rounded-full">
              <ShieldCheck className="w-3.5 h-3.5" />
              Admin
            </span>
          )}

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            className="inline-flex items-center justify-center p-2 rounded-sm border border-[#e8dec8]/30 text-[#e8dec8] hover:text-white hover:bg-[#e8dec8]/10 transition cursor-pointer"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          {/* Dropdown Menu */}
          {menuOpen && (
            <div className="absolute right-0 top-12 w-56 rounded-sm border border-[#e8dec8]/25 bg-[#0b0908]/95 backdrop-blur-md shadow-xl py-2 flex flex-col">
              {isAdmin ? (
                <>
                  <Link
                    to="/admin/products/new"
                    onClick={closeMenu}
                    className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-[#e8dec8] hover:bg-[#e8dec8]/10 hover:text-white transition"
                  >
                    <Plus className="w-4 h-4" />
                    Add Product
                  </Link>
                  <Link
                    to="/admin/orders"
                    onClick={closeMenu}
                    className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-[#e8dec8] hover:bg-[#e8dec8]/10 hover:text-white transition"
                  >
                    <Package className="w-4 h-4" />
                    Orders
                  </Link>
                  <Link
                    to="/admin/users"
                    onClick={closeMenu}
                    className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-[#e8dec8] hover:bg-[#e8dec8]/10 hover:text-white transition"
                  >
                    <Users className="w-4 h-4" />
                    Users
                  </Link>
                  <div className="my-1 border-t border-[#e8dec8]/15" />
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-[#b6aa96] hover:bg-[#e8dec8]/10 hover:text-white transition text-left cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/cart"
                    onClick={closeMenu}
                    className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-[#e8dec8] hover:bg-[#e8dec8]/10 hover:text-white transition"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    Cart
                  </Link>

                  {user ? (
                    <>
                      <Link
                        to="/orders"
                        onClick={closeMenu}
                        className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-[#e8dec8] hover:bg-[#e8dec8]/10 hover:text-white transition"
                      >
                        <Package className="w-4 h-4" />
                        Orders
                      </Link>
                      <Link
                        to="/profile"
                        onClick={closeMenu}
                        className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-[#e8dec8] hover:bg-[#e8dec8]/10 hover:text-white transition"
                      >
                        <CircleUserRound className="w-4 h-4" />
                        Profile
                      </Link>
                      <div className="my-1 border-t border-[#e8dec8]/15" />
                      <button
                        onClick={handleLogout}
                        className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-[#b6aa96] hover:bg-[#e8dec8]/10 hover:text-white transition text-left cursor-pointer"
                      >
                        <LogOut className="w-4 h-4" />
                        Logout
                      </button>
                    </>
                  ) : (
                    <Link
                      to="/login"
                      onClick={closeMenu}
                      className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-[#e8dec8] hover:bg-[#e8dec8]/10 hover:text-white transition"
                    >
                      <User className="w-4 h-4" />
                      Account
                    </Link>
                  )}

                </>
              )}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
