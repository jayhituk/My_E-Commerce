import { Link } from 'react-router-dom';
import {
  Printer,
  Download,
  ArrowLeft,
  MessageCircle,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';

const OrderBillActions = ({ orderRef, waClicked, onPrint, onWhatsApp }) => {
  return (
    <div className="print:hidden bg-white border border-[#e7dfd1] rounded-2xl p-6 sm:p-8 shadow-sm space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div>
          <p className="text-[11px] font-bold tracking-wider uppercase text-[#c9382b]">
            Final Order Bill
          </p>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#1f1c18] mt-1">
            Order Reference: #{orderRef}
          </h1>
          <p className="text-xs sm:text-sm text-[#5f574d] mt-1.5 leading-relaxed">
            Check your itemized bill below, then click{' '}
            <strong className="text-[#1f1c18]">
              Confirm Order on WhatsApp
            </strong>{' '}
            to share it with our store.
          </p>
        </div>

        <div className="flex flex-row sm:flex-col gap-2 shrink-0">
          <button
            onClick={onPrint}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full border border-[#dfd5c5] bg-[#faf6ee] hover:bg-[#f1eadc] text-[#c9382b] text-xs font-semibold transition cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            Print Bill
          </button>
          <button
            onClick={onPrint}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-[#1f1c18] hover:bg-black text-white text-xs font-semibold transition cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            Download PDF
          </button>
        </div>
      </div>

      <div className="border-t border-[#eee6d8] pt-5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <Link
          to="/orders"
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-[#dfd5c5] bg-[#faf6ee] hover:bg-[#f1eadc] text-[#1f1c18] text-xs font-semibold transition"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Orders
        </Link>

        <button
          onClick={onWhatsApp}
          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#22c55e] hover:bg-[#16a34a] text-white text-sm font-semibold shadow-sm transition cursor-pointer"
        >
          <MessageCircle className="w-4 h-4" />
          Confirm Order on WhatsApp
        </button>
      </div>

      {waClicked && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-xl border border-[#dce4dc] bg-[#f7faf7] px-4 py-3 text-xs text-[#2d3b2d]">
          <div className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#2f6f3e] shrink-0 mt-0.5" />
            <span>
              Your order details are ready in WhatsApp. Please press Send to
              share your order with our store.
            </span>
          </div>
          <button
            onClick={onWhatsApp}
            className="inline-flex items-center gap-1 text-[#2f6f3e] font-semibold hover:underline shrink-0 cursor-pointer"
          >
            Open WhatsApp Again
            <ExternalLink className="w-3 h-3" />
          </button>
        </div>
      )}
    </div>
  );
};

export default OrderBillActions;
