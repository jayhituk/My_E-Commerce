import { MessageCircle } from 'lucide-react';

const ProductOrderCard = ({
  user,
  productName,
  shortId,
  totalWithWrap,
  onOrder,
  onOpenAuth,
  phone = import.meta.env.VITE_STORE_PHONE,
}) => {

  const waText = encodeURIComponent(
    `Hi, I have a question about ${productName} (${shortId})`
  );

  return (
    <div className="space-y-4">
      {/* Header Price Row */}
      <div className="flex items-center justify-between text-sm">
        <div>
          <p className="font-semibold text-white">Customize for me</p>
          <p className="text-xs text-[#a89f91]">Gift wrap & card included</p>
        </div>
        <span className="font-bold text-white text-base">₹{totalWithWrap}</span>
      </div>

      {/* Primary Order Button (Disabled when logged out) */}
      <button
        onClick={onOrder}
        disabled={!user}
        className={`w-full py-3 rounded-full text-sm font-semibold transition shadow-md ${
          user
            ? 'bg-[#8f5ec2] hover:bg-[#7c4ab1] text-white cursor-pointer'
            : 'bg-[#8f5ec2]/45 text-white/60 cursor-not-allowed'
        }`}
      >
        Order Gift for ₹{totalWithWrap}
      </button>

      {/* Sign in to Order Card (only shown when logged out) */}
      {!user && (
        <div className="rounded-xl bg-[#151214] border border-white/10 p-4 space-y-2.5">
          <p className="text-xs font-semibold text-white">Sign in to order</p>
          <p className="text-[11px] text-[#b6aa96] leading-relaxed">
            Sign in with Google, WhatsApp, or email. New here? It creates your
            account. You&apos;ll come back to this page to pay.
          </p>
          <button
            type="button"
            onClick={onOpenAuth}
            className="px-4 py-1.5 rounded-md bg-[#8f5ec2]/60 hover:bg-[#8f5ec2] text-white text-xs font-medium transition"
          >
            Sign in
          </button>
        </div>
      )}

      {/* Questions / WhatsApp Row */}
      <div className="flex flex-col items-center gap-2 pt-1 text-xs">
        <div className="flex items-center gap-2 text-[#c8bfb0]">
          <span>Questions?</span>
          {user ? (
            <a
              href={`https://wa.me/${phone}?text=${waText}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#4ade80]/60 text-[#4ade80] hover:bg-[#4ade80]/10 transition"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              Chat on WhatsApp
            </a>
          ) : (
            <button
              type="button"
              onClick={onOpenAuth}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#4ade80]/60 text-[#4ade80] hover:bg-[#4ade80]/10 transition"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              Sign in to chat
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductOrderCard;
