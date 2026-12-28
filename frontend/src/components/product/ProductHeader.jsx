import { useState } from 'react';
import { Copy, Check } from 'lucide-react';

const ProductHeader = ({ name, finalPrice, originalPrice, discountPrice, shortId }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <div className="flex flex-wrap items-center gap-4 mb-3">
        <h1 className="text-2xl sm:text-3xl font-bold text-[#e6c989] capitalize">
          {name}
        </h1>
        <span className="px-4 py-1 rounded-full bg-[#4ade80] text-[#0b0908] text-sm font-bold">
          ₹{finalPrice}
        </span>
        {discountPrice && discountPrice < originalPrice && (
          <span className="text-sm text-[#a89f91] line-through">
            ₹{originalPrice}
          </span>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-3 mb-7">
        <span className="px-3.5 py-1.5 rounded-full border border-white/20 text-[11px] font-medium text-[#e8dec8] bg-black/30">
          Product ID: {shortId}
        </span>
        <button
          onClick={handleCopyLink}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#f07b29]/60 text-[11px] font-medium text-[#f07b29] hover:bg-[#f07b29]/10 transition"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5" />
              Copied!
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              Copy ID & Link
            </>
          )}
        </button>
      </div>
    </>
  );
};

export default ProductHeader;
