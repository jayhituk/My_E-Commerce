import { Link } from 'react-router-dom';
import { ShoppingBag, ArrowRight } from 'lucide-react';

const EmptyCart = () => {
  return (
    <div className="rounded-2xl bg-[#161210] border border-[#e8dec8]/15 py-20 px-6 text-center shadow-xl">
      <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-[#e8dec8]/10 border border-[#e8dec8]/25 flex items-center justify-center text-[#e8dec8]">
        <ShoppingBag className="w-6 h-6" />
      </div>
      <p className="text-sm sm:text-base text-[#d6cbb9] mb-2">
       Your Card Is Empty.
      </p>
      <p className="text-xs text-[#a89f91] mb-7">
        Explore handcrafted luxury gifts for your special ones
      </p>
      <Link
        to="/"
        className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#e8dec8] text-[#0b0908] text-xs sm:text-sm font-semibold hover:bg-white transition"
      >
        Explore Gifts
        <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  );
};

export default EmptyCart;
