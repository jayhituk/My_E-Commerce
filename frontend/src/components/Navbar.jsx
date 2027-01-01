import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  ShoppingCart,
  CircleUserRound,
  Package,
  LogOut,
  Users,
  ShieldCheck,
  Plus,
  Menu,
  X,
  Sparkles,
  Sun,
  Moon,
  SunMedium,
} from "lucide-react";
import logo from "../assets/logo.png";
import { useAuth } from "../context/useAuth";
import { useTheme } from "../context/ThemeContext";

const Navbar = () => {
  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const handleLogout = async () => {
    setMenuOpen(false);
    await logout();
    navigate("/");
  };

  const closeMenu = () => setMenuOpen(false);

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-[#0b0908]/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 h-18 sm:h-20 flex items-center justify-between gap-4">
        {/* Left: Brand Logo */}
        <Link
          to="/"
          onClick={closeMenu}
          className="flex items-center gap-3 font-luxury text-xl sm:text-2xl text-[#f5f0e6] tracking-wide hover:text-[#f07b29] transition shrink-0"
        >
          <img
            src={logo}
            alt="JK Gift Store"
            className="h-9 w-9 rounded-full object-cover border border-[#e8dec8]/30 bg-[#1a1715]"
          />
          <span>JK Gift Store</span>
        </Link>

        {/* Center: Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-8 text-sm">
          {isAdmin ? (
            <>
              <Link
                to="/admin/products/new"
                className={`transition ${
                  isActive("/admin/products/new")
                    ? "text-[#f5f0e6] font-medium"
                    : "text-[#a89f91] hover:text-[#f5f0e6]"
                }`}
              >
                Add Product
              </Link>
              <Link
                to="/admin/orders"
                className={`transition ${
                  isActive("/admin/orders")
                    ? "text-[#f5f0e6] font-medium"
                    : "text-[#a89f91] hover:text-[#f5f0e6]"
                }`}
              >
                Orders
              </Link>
              <Link
                to="/admin/users"
                className={`transition ${
                  isActive("/admin/users")
                    ? "text-[#f5f0e6] font-medium"
                    : "text-[#a89f91] hover:text-[#f5f0e6]"
                }`}
              >
                Users
              </Link>
            </>
          ) : (
            <>
              <Link
                to="/"
                className={`transition ${
                  isActive("/")
                    ? "text-[#f5f0e6] font-medium"
                    : "text-[#a89f91] hover:text-[#f5f0e6]"
                }`}
              >
                Home
              </Link>
              <a
                href="/#collection"
                className="text-[#a89f91] hover:text-[#f5f0e6] transition"
              >
                Collection
              </a>
              <a
                href="/#custom-orders"
                className="text-[#a89f91] hover:text-[#f5f0e6] transition"
              >
                Custom Orders
              </a>
              <Link
                to="/orders"
                className={`transition ${
                  isActive("/orders")
                    ? "text-[#f5f0e6] font-medium"
                    : "text-[#a89f91] hover:text-[#f5f0e6]"
                }`}
              >
                My Orders
              </Link>
            </>
          )}
        </div>

        {/* Right: Theme Toggle + Cart + Login / Profile + Mobile Toggle */}
        <div className="flex items-center gap-3 sm:gap-4">
          {/* Dark <-> Light Cream Theme Toggle */}
          {/* 3-Way Theme Toggle: Dark -> Cream -> Full Light */}
          {/* 3-Way Theme Toggle: Dark -> Soft Dark (Dim) -> Cream */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            title={
              theme === "dark"
                ? "Mode: Dark (Click for Soft Dark)"
                : theme === "dim"
                  ? "Mode: Soft Dark (Click for Cream)"
                  : "Mode: Cream (Click for Dark)"
            }
            className="p-2 rounded-full border border-white/15 text-[#e8dec8] hover:border-[#f07b29]/60 hover:text-[#f07b29] transition cursor-pointer"
          >
            {theme === "dark" && <Moon className="w-4 h-4" />}
            {theme === "dim" && (
              <SunMedium className="w-4 h-4 text-[#f07b29]" />
            )}
            {theme === "cream" && <Sun className="w-4 h-4 text-[#f07b29]" />}
          </button>

          {isAdmin ? (
            <>
              <span className="hidden sm:inline-flex items-center gap-1 text-[11px] uppercase tracking-wider font-medium border border-[#f07b29]/40 bg-[#f07b29]/10 text-[#f07b29] px-2.5 py-1 rounded-full">
                <ShieldCheck className="w-3.5 h-3.5" />
                Admin
              </span>
              <button
                type="button"
                onClick={handleLogout}
                className="hidden md:inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/15 text-xs font-medium text-[#e8dec8] hover:bg-white/5 hover:text-[#f07b29] transition cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                Logout
              </button>
            </>
          ) : (
            <>
              {/* Cart Icon */}
              <Link
                to="/cart"
                onClick={closeMenu}
                aria-label="Cart"
                className="p-2 text-[#e8dec8] hover:text-[#f07b29] transition"
              >
                <ShoppingCart className="w-5 h-5" strokeWidth={1.8} />
              </Link>

              {/* Logged-in User vs Orange Login Pill */}
              {user ? (
                <div className="hidden md:flex items-center gap-2.5">
                  <Link
                    to="/profile"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/15 bg-[#141210] text-xs font-medium text-[#f5f0e6] hover:border-[#f07b29]/50 transition"
                  >
                    <CircleUserRound className="w-4 h-4 text-[#f07b29]" />
                    <span>{user.fullName?.firstname || "Profile"}</span>
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    aria-label="Logout"
                    title="Logout"
                    className="p-2 rounded-full border border-white/15 text-[#a89f91] hover:text-[#f07b29] hover:bg-white/5 transition cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <Link
                  to="/login"
                  onClick={closeMenu}
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#f07b29] hover:bg-[#dc6a1b] text-white text-xs sm:text-sm font-semibold shadow-[0_6px_20px_rgba(240,123,41,0.3)] transition"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Login</span>
                </Link>
              )}
            </>
          )}

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            className="md:hidden inline-flex items-center justify-center p-2 rounded-lg border border-white/15 text-[#e8dec8] hover:text-[#f07b29] hover:bg-white/5 transition cursor-pointer"
          >
            {menuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#0b0908]/98 backdrop-blur-md px-6 py-4 flex flex-col gap-1">
          {isAdmin ? (
            <>
              <Link
                to="/admin/products/new"
                onClick={closeMenu}
                className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm text-[#e8dec8] hover:bg-white/5"
              >
                <Plus className="w-4 h-4 text-[#f07b29]" />
                Add Product
              </Link>
              <Link
                to="/admin/orders"
                onClick={closeMenu}
                className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm text-[#e8dec8] hover:bg-white/5"
              >
                <Package className="w-4 h-4 text-[#f07b29]" />
                Orders
              </Link>
              <Link
                to="/admin/users"
                onClick={closeMenu}
                className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm text-[#e8dec8] hover:bg-white/5"
              >
                <Users className="w-4 h-4 text-[#f07b29]" />
                Users
              </Link>
              <div className="my-1.5 border-t border-white/10" />
              <button
                type="button"
                onClick={handleLogout}
                className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm text-[#a89f91] hover:bg-white/5 hover:text-[#f07b29] text-left cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/"
                onClick={closeMenu}
                className="px-3 py-2.5 rounded-lg text-sm text-[#e8dec8] hover:bg-white/5"
              >
                Home
              </Link>
              <a
                href="/#collection"
                onClick={closeMenu}
                className="px-3 py-2.5 rounded-lg text-sm text-[#e8dec8] hover:bg-white/5"
              >
                Collection
              </a>
              <a
                href="/#custom-orders"
                onClick={closeMenu}
                className="px-3 py-2.5 rounded-lg text-sm text-[#e8dec8] hover:bg-white/5"
              >
                Custom Orders
              </a>
              <Link
                to="/orders"
                onClick={closeMenu}
                className="px-3 py-2.5 rounded-lg text-sm text-[#e8dec8] hover:bg-white/5"
              >
                My Orders
              </Link>

              {user && (
                <>
                  <div className="my-1.5 border-t border-white/10" />
                  <Link
                    to="/profile"
                    onClick={closeMenu}
                    className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm text-[#e8dec8] hover:bg-white/5"
                  >
                    <CircleUserRound className="w-4 h-4 text-[#f07b29]" />
                    Profile
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm text-[#a89f91] hover:bg-white/5 hover:text-[#f07b29] text-left cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </button>
                </>
              )}
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
