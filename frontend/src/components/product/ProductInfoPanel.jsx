import { ShoppingCart } from 'lucide-react';

const ProductInfoPanel = ({
  product,
  finalPrice,
  wrapCharge,
  totalWithWrap,
  giftWrap,
  setGiftWrap,
  customText,
  setCustomText,
  onAddToCart,
}) => {
  return (
    <div className="space-y-7 pt-1">
      <div>
        <button
          onClick={onAddToCart}
          disabled={product.stock === 0}
          className="w-full sm:w-[440px] py-3.5 px-6 rounded-full bg-[#f07b29] hover:bg-[#dc6a1b] disabled:opacity-50 text-white text-sm font-semibold shadow-lg transition flex items-center justify-center gap-2"
        >
          <ShoppingCart className="w-4 h-4" />
          {product.stock > 0
            ? `Add to Cart — ₹${totalWithWrap}`
            : 'Out of Stock'}
        </button>
        <p className="text-xs text-[#e8dec8] mt-2.5">
          ₹{finalPrice} · Free greeting card included
        </p>
      </div>

      {(product.giftOptions?.giftWrapAvailable || product.isCustomizable) && (
        <div className="sm:w-[440px] space-y-3 p-4 rounded-xl bg-white/5 border border-white/10">
          {product.giftOptions?.giftWrapAvailable && (
            <label className="flex items-center justify-between text-xs cursor-pointer">
              <span className="flex items-center gap-2 text-[#f5f0e6]">
                <input
                  type="checkbox"
                  checked={giftWrap}
                  onChange={(e) => setGiftWrap(e.target.checked)}
                  className="accent-[#f07b29] w-4 h-4"
                />
                Add Luxury Gift Wrapping
              </span>
              <span className="text-[#4ade80] font-medium">+₹{wrapCharge}</span>
            </label>
          )}

          {product.isCustomizable && (
            <div>
              <label className="block text-[11px] text-[#c8bfb0] mb-1">
                Custom Name / Note
              </label>
              <input
                type="text"
                value={customText}
                onChange={(e) => setCustomText(e.target.value)}
                placeholder="Write name or short wish..."
                maxLength={product.customizationOptions?.maxTextLength || 40}
                className="w-full bg-[#0b0908] border border-white/15 rounded-lg px-3 py-2 text-xs text-white placeholder:text-[#a89f91]/70 focus:outline-none focus:border-[#f07b29]"
              />
            </div>
          )}
        </div>
      )}

      <div>
        <h2 className="text-sm font-bold text-white mb-3">What you get</h2>
        <ul className="space-y-2 text-xs text-[#d6cbb9] list-disc list-inside leading-relaxed">
          <li>Premium handcrafted quality checked before dispatch.</li>
          <li>Complimentary personalized greeting card included free.</li>
          <li>One payment of ₹{finalPrice} — no hidden charges.</li>
          <li>Safe protective packaging delivered across India in 2–5 days.</li>
          <li>Easy support on WhatsApp for order tracking & queries.</li>
        </ul>
      </div>

      <div className="pt-2 border-t border-white/10 max-w-md">
        <h3 className="text-sm font-bold text-white mb-1">Want modifications?</h3>
        <p className="text-xs text-[#b794f4] font-medium mb-2">
          Our team customises it for you
        </p>
        <p className="text-xs text-[#c8bfb0] leading-relaxed mb-3">
          Share your name, photo, or special request on WhatsApp. First preview
          within 24–48 hours with one round of changes included.
        </p>
        <p className="text-xs text-[#c8bfb0]">
          <span className="text-[#4ade80] font-semibold">Included:</span> Custom
          note, ribbon color preference, and gift box styling.
        </p>
      </div>
    </div>
  );
};

export default ProductInfoPanel;
