import { Link, useNavigate } from 'react-router-dom';
import { Pencil, Sparkles } from 'lucide-react';

const ProductCard = ({ product, isAdmin }) => {
  const navigate = useNavigate();
  const hasDiscount =
    product.discountPrice !== null &&
    product.discountPrice !== undefined &&
    product.discountPrice < product.price;
  const displayPrice = hasDiscount ? product.discountPrice : product.price;
  const productName = product.name || product.title || 'Gift Item';
  const imageUrl =
    (typeof product.images?.[0] === 'string'
      ? product.images[0]
      : product.images?.[0]?.url) || 'https://placehold.co/400x400?text=Gift';

  return (
    <div className="relative bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-md transition">
      {/* Sirf Admin login hone par side me Update button dikhega */}
      {isAdmin && (
        <button
          onClick={(e) => {
            e.preventDefault();
            navigate(`/admin/products/edit/${product._id}`);
          }}
          className="absolute top-2.5 right-2.5 z-10 inline-flex items-center gap-1 bg-blue-600 text-white text-xs font-medium px-2.5 py-1.5 rounded-lg shadow hover:bg-blue-700"
        >
          <Pencil className="w-3.5 h-3.5" />
          Update
        </button>
      )}

      <Link to={`/product/${product._id}`} className="block">
        <div className="aspect-square bg-gray-100 overflow-hidden">
          <img
            src={imageUrl}
            alt={productName}
            className="w-full h-full object-cover hover:scale-105 transition duration-300"
          />
        </div>

        <div className="p-3.5">
          {product.isCustomizable && (
            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-rose-600 bg-rose-50 px-2 py-0.5 rounded-full mb-1.5">
              <Sparkles className="w-3 h-3" />
              Customizable
            </span>
          )}

          <h3 className="font-semibold text-gray-800 text-sm line-clamp-1">
            {productName}
          </h3>

          <div className="mt-1.5 flex items-baseline gap-2">
            <span className="text-base font-bold text-gray-900">
              ₹{displayPrice}
            </span>
            {hasDiscount && (
              <span className="text-xs text-gray-400 line-through">
                ₹{product.price}
              </span>
            )}
          </div>
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;
