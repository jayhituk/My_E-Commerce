import { Link } from 'react-router-dom';
import { Package, ShoppingBag, Settings } from 'lucide-react';

const ProfileQuickLinks = ({ isAdmin }) => {
  return (
    <div className="grid sm:grid-cols-2 gap-4">
      <Link
        to={isAdmin ? '/admin/customer-orders' : '/orders'}
        className="rounded-2xl bg-[#161210] border border-white/10 hover:border-[#e8dec8]/40 p-5 flex items-center gap-4 transition"
      >
        <div className="w-11 h-11 rounded-xl bg-[#e8dec8]/10 flex items-center justify-center text-[#e8dec8]">
          <Package className="w-5 h-5" />
        </div>
        <div>
          <p className="text-sm font-semibold text-[#f5f0e6]">
            {isAdmin ? 'Manage Orders' : 'My Orders'}
          </p>
          <p className="text-xs text-[#a89f91]">
            {isAdmin
              ? 'Customer-wise orders & status update'
              : 'Order tracking & bills'}
          </p>
        </div>
      </Link>

      <Link
        to={isAdmin ? '/admin/products/new' : '/cart'}
        className="rounded-2xl bg-[#161210] border border-white/10 hover:border-[#e8dec8]/40 p-5 flex items-center gap-4 transition"
      >
        <div className="w-11 h-11 rounded-xl bg-[#e8dec8]/10 flex items-center justify-center text-[#e8dec8]">
          {isAdmin ? (
            <Settings className="w-5 h-5" />
          ) : (
            <ShoppingBag className="w-5 h-5" />
          )}
        </div>
        <div>
          <p className="text-sm font-semibold text-[#f5f0e6]">
            {isAdmin ? 'Add New Product' : 'My Gift Cart'}
          </p>
          <p className="text-xs text-[#a89f91]">
            {isAdmin
              ? 'Add  new Items in Store'
              : 'Checkout Saved items '}
          </p>
        </div>
      </Link>
    </div>
  );
};

export default ProfileQuickLinks;
