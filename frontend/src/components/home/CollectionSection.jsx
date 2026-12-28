import { Link } from 'react-router-dom';
import { Pencil, Trash2 } from 'lucide-react';
import { getImgUrl } from '../../utils/media';

const CollectionSection = ({
  products,
  categories,
  occasions,
  filteredProducts,
  selectedCategory,
  setSelectedCategory,
  selectedOccasion,
  setSelectedOccasion,
  loading,
  isAdmin = false,
  onEdit,
  onDelete,
}) => {
  return (
    <section id="collection" className="max-w-7xl mx-auto px-6 py-20">
      <div className="text-center mb-14">
        <h2 className="font-luxury text-3xl sm:text-4xl text-[#f5f0e6] mb-3">
          Choose Gifts From Our Curated Collection
        </h2>
        <p className="text-xs text-[#a89f91]">
          {filteredProducts.length} designs. Tap any gift to customize & preview.
        </p>
      </div>

      <div className="grid lg:grid-cols-[220px_1fr] gap-10">
        {/* Sidebar Filters */}
        <aside className="hidden md:block w-64 shrink-0">
          <div>
            <h3 className="font-luxury text-[#e8dec8] text-base mb-3">Category</h3>
            <ul className="space-y-1.5">
              <li>
                <button
                  onClick={() => setSelectedCategory('all')}
                  className={`w-full flex justify-between py-1.5 px-2 rounded transition text-left ${
                    selectedCategory === 'all'
                      ? 'text-white font-medium border-l-2 border-[#e8dec8] bg-white/5'
                      : 'text-[#a89f91] hover:text-white'
                  }`}
                >
                  <span>All categories</span>
                  <span className="text-xs opacity-60">{products.length}</span>
                </button>
              </li>
              {categories.map((cat) => {
                const count = products.filter((p) => {
                  const id = typeof p.category === 'object' ? p.category?._id : p.category;
                  return id === cat._id;
                }).length;
                return (
                  <li key={cat._id}>
                    <button
                      onClick={() => setSelectedCategory(cat._id)}
                      className={`w-full flex justify-between py-1.5 px-2 rounded transition text-left ${
                        selectedCategory === cat._id
                          ? 'text-white font-medium border-l-2 border-[#e8dec8] bg-white/5'
                          : 'text-[#a89f91] hover:text-white'
                      }`}
                    >
                      <span className="capitalize">{cat.name}</span>
                      <span className="text-xs opacity-60">{count}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {occasions.length > 0 && (
            <div>
              <h3 className="font-luxury text-[#e8dec8] text-base mb-3">Occasion</h3>
              <ul className="space-y-1.5">
                <li>
                  <button
                    onClick={() => setSelectedOccasion('all')}
                    className={`w-full flex justify-between py-1.5 px-2 rounded transition text-left ${
                      selectedOccasion === 'all'
                        ? 'text-white font-medium border-l-2 border-[#e8dec8] bg-white/5'
                        : 'text-[#a89f91] hover:text-white'
                    }`}
                  >
                    <span>All occasions</span>
                    <span className="text-xs opacity-60">{products.length}</span>
                  </button>
                </li>
                {occasions.map((occ) => (
                  <li key={occ}>
                    <button
                      onClick={() => setSelectedOccasion(occ)}
                      className={`w-full flex justify-between py-1.5 px-2 rounded transition text-left ${
                        selectedOccasion === occ
                          ? 'text-white font-medium border-l-2 border-[#e8dec8] bg-white/5'
                          : 'text-[#a89f91] hover:text-white'
                      }`}
                    >
                      <span>{occ}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>

        {/* Product Grid */}
        <div>
          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5">
              {[1, 2, 3, 4].map((n) => (
                <div
                  key={n}
                  className="aspect-[3/4] rounded-xl bg-white/5 animate-pulse"
                />
              ))}
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="text-center py-20 border border-white/10 rounded-xl bg-white/5">
              <p className="font-luxury text-xl text-[#e8dec8] mb-2">
                No gifts found
              </p>
              <p className="text-xs text-[#a89f91]">
                Try switching filters or add a new product from the Admin panel.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product) => {
                const imgUrl = getImgUrl(product.images?.[0]);
                return (
                  <div key={product._id} className="relative group">
                    {isAdmin && (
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
                          className="w-8 h-8 rounded-full bg-black/70 hover:bg-[#f07b29] text-white flex items-center justify-center border border-white/25 backdrop-blur transition"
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
                          className="w-8 h-8 rounded-full bg-black/70 hover:bg-rose-600 text-white flex items-center justify-center border border-white/25 backdrop-blur transition"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    )}

                    <Link to={`/product/${product._id}`} className="block">
                      <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-[#1a1512] border border-white/10 group-hover:border-[#e8dec8]/60 transition duration-300">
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
                        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/70 to-transparent" />
                        <span className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-black/50 backdrop-blur border border-white/30 flex items-center justify-center text-xs text-white group-hover:bg-[#e8dec8] group-hover:text-[#0b0908] transition">
                          →
                        </span>
                      </div>

                      <div className="mt-3">
                        <h3 className="font-luxury text-sm text-[#f5f0e6] line-clamp-1 group-hover:text-[#e8dec8] transition">
                          {product.name}
                        </h3>
                        <p className="text-xs text-[#a89f91] mt-0.5">
                          ₹{product.discountPrice || product.price}
                          {product.giftOptions?.giftWrapAvailable && ' · Gift wrap'}
                        </p>
                      </div>
                    </Link>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default CollectionSection;
