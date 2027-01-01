import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Pencil, Trash2, ShoppingCart, Check } from 'lucide-react';
import { getImgUrl } from '../../../utils/media';

const ProductCard = ({
  product,
  isAdmin = false,
  onEdit,
  onDelete,
  onAddToCart,
}) => {
  const [added, setAdded] = useState(false);
  const [adding, setAdding] = useState(false);
  const imgUrl = getImgUrl(product.images?.[0]);

  const handleCartClick = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (adding || !onAddToCart) return;

    try {
      setAdding(true);
      await onAddToCart(product);
      setAdded(true);
      setTimeout(() => setAdded(false), 1500);
    } finally {
      setAdding(false);
    }
  };

  return (
    <div className="relative group">
      {/* Top-Right Action Buttons */}
      {isAdmin ? (
        <div className="absolute top-3 right-3 z-20 flex items-center gap-2">
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onEdit?.(product);
            }}
            aria-label="Edit product"
            title="Edit product"
            className="w-8 h-8 rounded-full bg-black/70 hover:bg-[#f07b29] text-white flex items-center justify-center border border-white/25 backdrop-blur transition cursor-pointer"
          >
            <Pencil className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onDelete?.(product);
            }}
            aria-label="Delete product"
            title="Delete product"
            className="w-8 h-8 rounded-full bg-black/70 hover:bg-rose-600 text-white flex items-center justify-center border border-white/25 backdrop-blur transition cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={handleCartClick}
          disabled={adding}
          aria-label="Add to cart"
          title="Add to cart"
          className={`absolute top-3 right-3 z-20 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-medium backdrop-blur border transition cursor-pointer disabled:opacity-60 ${
            added
              ? 'bg-emerald-600 border-emerald-400 text-white'
              : 'bg-black/70 hover:bg-[#f07b29] border-white/25 hover:border-[#f07b29] text-[#f5f0e6] hover:text-white'
          }`}
        >
          {added ? (
            <>
              <Check className="w-3.5 h-3.5" />
              <span>Added</span>
            </>
          ) : (
            <>
              <ShoppingCart className="w-3.5 h-3.5" />
              <span>{adding ? 'Adding...' : 'Add'}</span>
            </>
          )}
        </button>
      )}

      <Link to={`/product/${product._id}`} className="block">
        <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-[#141210] border border-white/10 group-hover:border-[#f07b29]/50 transition duration-300">
          {imgUrl ? (
            <img
              src={imgUrl}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-[#a89f91] font-luxury text-lg">
              Gift
            </div>
          )}
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/75 to-transparent" />
          <span className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-black/60 backdrop-blur border border-white/25 flex items-center justify-center text-xs text-white group-hover:bg-[#f07b29] group-hover:border-[#f07b29] transition">
            →
          </span>
        </div>

        <div className="mt-3">
          <h4 className="font-luxury text-sm text-[#f5f0e6] line-clamp-1 group-hover:text-[#f07b29] transition">
            {product.name}
          </h4>
          <p className="text-xs text-[#a89f91] mt-0.5">
            ₹{product.discountPrice || product.price}
            {product.giftOptions?.giftWrapAvailable && ' · Gift wrap'}
          </p>
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;
