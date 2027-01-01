import { Link } from 'react-router-dom';
import { Truck, ShieldCheck, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="w-full bg-[#0b0908] text-[#f5f0e6]">
      {/* Trust Strip */}
      <div className="border-y border-white/10">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-[#a89f91]">
          <div className="flex items-center gap-2.5">
            <Truck className="w-4 h-4 text-[#f07b29] shrink-0" />
            <span>
              <strong className="text-[#f5f0e6] font-medium">
                Free luxury shipping
              </strong>{' '}
              on orders ₹999+
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-4 h-4 text-[#f07b29] shrink-0" />
            <span>
              <strong className="text-[#f5f0e6] font-medium">
                100% personalization preview
              </strong>{' '}
              before we craft
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <MapPin className="w-4 h-4 text-[#f07b29] shrink-0" />
            <span>
              <strong className="text-[#f5f0e6] font-medium">
                India-wide delivery
              </strong>
              , hand-wrapped with care
            </span>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-16">
        <div className="mb-12">
          <h2 className="font-luxury text-4xl sm:text-5xl tracking-wide text-[#e8dec8] mb-3">
            JK GIFT STORE
          </h2>
          <p className="text-xs sm:text-sm text-[#a89f91] max-w-md leading-relaxed">
            Personalized &amp; luxury gifting — heirloom-quality keepsakes,
            bespoke hampers and hand-finished details for every occasion worth
            remembering.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-10">
          {/* Shop */}
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#e8772e] mb-4">
              Shop
            </p>
            <ul className="space-y-2.5 text-xs sm:text-sm text-[#c7beb0]">
              <li>
                <a href="#collection" className="hover:text-white transition">
                  Curated Collection
                </a>
              </li>
              <li>
                <a href="#custom-orders" className="hover:text-white transition">
                  Custom Orders
                </a>
              </li>
              <li>
                <Link to="/cart" className="hover:text-white transition">
                  My Cart
                </Link>
              </li>
              <li>
                <Link to="/orders" className="hover:text-white transition">
                  Track an Order
                </Link>
              </li>
            </ul>
          </div>

          {/* Account */}
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#e8772e] mb-4">
              Account
            </p>
            <ul className="space-y-2.5 text-xs sm:text-sm text-[#c7beb0]">
              <li>
                <Link to="/login" className="hover:text-white transition">
                  Login / Register
                </Link>
              </li>
              <li>
                <Link to="/profile" className="hover:text-white transition">
                  My Profile
                </Link>
              </li>
              <li>
                <Link to="/orders" className="hover:text-white transition">
                  My Orders
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#e8772e] mb-4">
              Contact
            </p>
            <p className="text-xs sm:text-sm text-[#8e857a]">
              Contact details coming soon.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-[#787066]">
          <p>© {new Date().getFullYear()} JK Gift Store. All rights reserved.</p>
          <p>Craftsmanship · Personalization · Sealed with wax</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
