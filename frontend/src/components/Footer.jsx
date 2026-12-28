import { Link } from 'react-router-dom';
import { MessageCircle, Mail, Phone, Gift } from 'lucide-react';

import ReviewsSection from '../components/home/ReviewsSection';


const STORE_PHONE = import.meta.env.VITE_STORE_PHONE;
const STORE_EMAIL = import.meta.env.VITE_STORE_EMAIL; // apna exact email daal lein

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="print:hidden bg-black border-t border-[#e8dec8]/15 text-[#c8bfb0]">
       
        <ReviewsSection />
      <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
        {/* Brand Info */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-[#f5efe6]">
            <Gift className="w-5 h-5 text-[#e8dec8]" />
            <span className="font-luxury text-xl font-semibold tracking-wide">
              JK Gift Store
            </span>
          </div>
          <p className="text-xs leading-relaxed text-[#a89f91] max-w-xs">
            Handcrafted &amp; personalized luxury gifts designed to make every
            celebration unforgettable. Gift wrap &amp; custom card included.
          </p>
        </div>

        {/* Quick Links */}
        <div className="space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#e8dec8]">
            Quick Links
          </h3>
          <ul className="space-y-2 text-xs">
            <li>
              <Link to="/" className="hover:text-[#f5efe6] transition">
                Home &amp; Gifts
              </Link>
            </li>
            <li>
              <Link to="/cart" className="hover:text-[#f5efe6] transition">
                Your Cart
              </Link>
            </li>
            <li>
              <Link to="/orders" className="hover:text-[#f5efe6] transition">
                My Orders
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact & WhatsApp */}
        <div className="space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#e8dec8]">
            Contact Us
          </h3>
          <div className="space-y-2 text-xs">
            <p className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-[#a89f91]" />
              <span>+{STORE_PHONE}</span>
            </p>
            <p className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-[#a89f91]" />
              <span>{STORE_EMAIL}</span>
            </p>
          </div>
          <a
            href={`https://wa.me/${STORE_PHONE}?text=${encodeURIComponent(
              'Hi, I have a question about JK Gift Store.'
            )}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 mt-2 px-4 py-1.5 rounded-full border border-[#4ade80]/60 text-[#4ade80] hover:bg-[#4ade80]/10 text-xs font-medium transition"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            Chat on WhatsApp
          </a>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 py-4 px-6 text-center text-[11px] text-[#8c8376]">
        © {year} JK Gift Store. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
