import { Link } from 'react-router-dom';
import { getImgUrl } from '../../utils/media';

const SimilarProducts = ({ products }) => {
  if (!products?.length) return null;

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 border-t border-white/10">
      <h2 className="text-xl sm:text-2xl font-bold text-[#f07b29] mb-6">
        Similar style gifts
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {products.map((item) => {
          const itemImg = getImgUrl(item.images?.[0]);
          const itemPrice =
            item.discountPrice && item.discountPrice < item.price
              ? item.discountPrice
              : item.price;

          return (
            <Link
              key={item._id}
              to={`/product/${item._id}`}
              className="group block"
            >
              <div className="relative aspect-[3/4.2] rounded-xl overflow-hidden bg-[#100d0f] border border-white/10 group-hover:border-[#f07b29]/70 transition">
                {itemImg ? (
                  <img
                    src={itemImg}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-[#a89f91] text-xs">
                    Gift
                  </div>
                )}

                <span className="absolute top-2 right-2 px-2 py-0.5 rounded bg-black/75 backdrop-blur-sm text-[10px] font-semibold text-white">
                  ₹{itemPrice}
                </span>
              </div>

              <p className="mt-2.5 text-center text-xs text-[#e8dec8] group-hover:text-[#f07b29] transition line-clamp-2 capitalize">
                {item.name}
              </p>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default SimilarProducts;
