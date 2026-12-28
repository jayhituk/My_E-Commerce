import { Link } from "react-router-dom";
import { Trash2, Plus, Minus, Gift } from "lucide-react";

const CartItemCard = ({ item, onUpdateQty, onRemove }) => {
  const product =
    item.product && typeof item.product === "object" ? item.product : {};
  const rawImage = product.images?.[0];
  const image = typeof rawImage === "string" ? rawImage : rawImage?.url || "";
  const title = product.title || product.name || item.title || "Gift Item";
  const custom = item.customizationData || {};

  return (
    <div className="flex flex-col sm:flex-row gap-4 p-4 rounded-2xl bg-[#161210] border border-white/10">
      <Link
        to={`/product/${product._id}`}
        className="w-full sm:w-24 h-28 rounded-xl overflow-hidden bg-[#0b0908] shrink-0 border border-white/10"
      >
        {image ? (
          <img src={image} alt={title} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-[#a89f91]">
            <Gift className="w-6 h-6 opacity-50" />
          </div>
        )}
      </Link>

      <div className="flex-1 min-w-0 flex flex-col justify-between gap-2">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <Link
              to={`/product/${product._id}`}
              className="font-luxury text-lg text-[#f5f0e6] hover:text-[#e8dec8] transition line-clamp-1 capitalize"
            >
              {title}
            </Link>
            {custom.includeGiftWrap && (
              <p className="text-[11px] text-[#4ade80] mt-0.5">
                + Luxury Gift Wrap included
              </p>
            )}
            {custom.customText && (
              <p className="text-[11px] text-[#c8bfb0] mt-0.5">
                Note: &ldquo;{custom.customText}&rdquo;
              </p>
            )}
          </div>

          <button
            onClick={() => onRemove(item._id)}
            aria-label="Remove item"
            className="text-[#a89f91] hover:text-rose-400 transition p-1"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center justify-between pt-2">
          <div className="inline-flex items-center rounded-lg border border-white/15 bg-[#0b0908]">
            <button
              onClick={() => onUpdateQty(item, -1)}
              className="p-2 text-[#c8bfb0] hover:text-white transition"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="px-3 text-xs font-medium text-[#f5f0e6]">
              {item.quantity || 1}
            </span>
            <button
              onClick={() => onUpdateQty(item, 1)}
              className="p-2 text-[#c8bfb0] hover:text-white transition"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>

          <p className="text-sm font-semibold text-[#e8dec8]">
            ₹{item.itemTotal}
          </p>
        </div>
      </div>
    </div>
  );
};

export default CartItemCard;
