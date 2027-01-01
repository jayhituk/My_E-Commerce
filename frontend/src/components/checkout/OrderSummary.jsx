import { CheckCircle2 } from 'lucide-react';

const GIFT_WRAP_PRICE = 49;

const OrderSummary = ({ cart, placing, onPlaceOrder }) => {
  // Check karo kitne items par gift wrap selected hai
  const giftWrapTotal = cart.items.reduce((sum, item) => {
    const hasGiftWrap = Boolean(
      item.giftWrap || item.isGiftWrapped || item.luxuryGiftWrap
    );
    return sum + (hasGiftWrap ? GIFT_WRAP_PRICE * (item.quantity || 1) : 0);
  }, 0);

  // Items ka base subtotal (bina gift wrap ke, taaki double count na ho)
  const itemsSubtotal = Math.max(0, (cart.totalPrice || 0) - giftWrapTotal);

  const deliveryCharge = cart.totalPrice >= 999 ? 0 : 49;
  const finalAmount = (cart.totalPrice || 0) + deliveryCharge;

  return (
    <div className="bg-[#141414] border border-white/10 rounded-2xl p-5 h-fit">
      <h2 className="font-luxury text-xl text-[#f5efe6] mb-4">Order Summary</h2>

      <div className="space-y-2 mb-3 text-xs text-[#b8afa2]">
        {cart.items.map((item) => {
          const hasGiftWrap = Boolean(
            item.giftWrap || item.isGiftWrapped || item.luxuryGiftWrap
          );

          return (
            <div key={item._id} className="flex justify-between gap-2">
              <div className="truncate">
                <p className="truncate">
                  {item.product?.title || item.product?.name || 'Gift Item'} × {item.quantity}
                </p>
                {hasGiftWrap && (
                  <p className="text-[11px] text-green-400">+ Luxury Gift Wrap</p>
                )}
              </div>
              <span className="text-[#f5efe6] shrink-0">
                ₹{item.itemTotal ?? (item.product?.price || 0) * (item.quantity || 1)}
              </span>
            </div>
          );
        })}
      </div>

      <div className="border-t border-white/10 pt-3 space-y-2 text-sm text-[#b8afa2]">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span className="text-[#f5efe6]">₹{itemsSubtotal}</span>
        </div>

        {giftWrapTotal > 0 && (
          <div className="flex justify-between">
            <span>Luxury Gift Wrapping</span>
            <span className="text-green-400">+₹{giftWrapTotal}</span>
          </div>
        )}

        <div className="flex justify-between">
          <span>Delivery</span>
          <span className={deliveryCharge === 0 ? 'text-green-400' : 'text-[#f5efe6]'}>
            {deliveryCharge === 0 ? 'Free' : `₹${deliveryCharge}`}
          </span>
        </div>

        <div className="flex justify-between font-bold text-[#f5efe6] pt-2 border-t border-white/10 text-base">
          <span>Total</span>
          <span>₹{finalAmount}</span>
        </div>
      </div>

      <button
        onClick={onPlaceOrder}
        disabled={placing}
        className="mt-5 w-full inline-flex items-center justify-center gap-2 bg-[#d96b1f] hover:bg-[#c25d18] text-white py-3 rounded-full text-sm font-medium disabled:opacity-60 transition"
      >
        <CheckCircle2 className="w-4 h-4" />
        {placing ? 'Placing Order...' : 'Place Order'}
      </button>
    </div>
  );
};

export default OrderSummary;
