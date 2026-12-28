import { Gift, Play } from 'lucide-react';
import { getImgUrl } from '../../utils/media';

const ProductGallery = ({ product, activeImage, setActiveImage }) => {
  return (
    <div>
      <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#0e0b0d] border border-white/10 shadow-xl">
        {activeImage ? (
          <img
            src={activeImage}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-[#a89f91] gap-2">
            <Gift className="w-10 h-10 opacity-40" />
            <span className="text-sm">No Image Available</span>
          </div>
        )}

        <div className="absolute inset-x-0 top-0 p-4 bg-gradient-to-b from-black/70 to-transparent flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-[#e8dec8] text-[#0b0908] flex items-center justify-center text-xs font-bold shrink-0">
            JK
          </div>
          <div className="min-w-0">
            <p className="text-xs font-semibold text-white truncate capitalize">
              {product.name}
            </p>
            <p className="text-[10px] text-[#c8bfb0]">JK Gift Store</p>
          </div>
        </div>

        {product.videos?.length > 0 && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-14 h-10 rounded-xl bg-rose-600/90 flex items-center justify-center shadow-lg">
              <Play className="w-5 h-5 text-white fill-white" />
            </div>
          </div>
        )}
      </div>

      {product.images?.length > 1 && (
        <div className="flex gap-2.5 mt-3 overflow-x-auto pb-1">
          {product.images.map((img, i) => {
            const url = getImgUrl(img);
            return (
              <button
                key={i}
                onClick={() => setActiveImage(url)}
                className={`w-16 h-16 rounded-lg overflow-hidden border-2 shrink-0 transition ${
                  activeImage === url
                    ? 'border-[#f07b29]'
                    : 'border-white/10 opacity-70 hover:opacity-100'
                }`}
              >
                <img src={url} alt="" className="w-full h-full object-cover" />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ProductGallery;
