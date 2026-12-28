import { Link } from 'react-router-dom';

const CartOrderSummary = ({ grandTotal, onCheckout }) => {
  return (
    <div className="rounded-2xl bg-[#161210] border border-[#e8dec8]/20 p-6 space-y-4">
      <h2 className="font-luxury text-xl text-[#e8dec8]">Order Summary</h2>

      <div className="space-y-2.5 text-xs text-[#c8bfb0] border-b border-white/10 pb-4">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span className="text-[#f5f0e6]">₹{grandTotal}</span>
        </div>
        <div className="flex justify-between">
          <span>Greeting Card</span>
          <span className="text-[#4ade80]">Free</span>
        </div>
      </div>

      <div className="flex justify-between text-base font-semibold text-[#f5f0e6]">
        <span>Total</span>
        <span className="text-[#e8dec8]">₹{grandTotal}</span>
      </div>

      <button
        onClick={onCheckout}
        className="w-full py-3 rounded-full bg-[#f07b29] hover:bg-[#dc6a1b] text-white text-sm font-semibold transition shadow-lg"
      >
        Proceed to Checkout
      </button>

      <Link
        to="/"
        className="block text-center text-xs text-[#b6aa96] hover:text-[#e8dec8] transition"
      >
        ← Continue Shopping
      </Link>
    </div>
  );
};

export default CartOrderSummary;
