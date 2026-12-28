import { Link } from 'react-router-dom';
import { MapPin, FileText, Package } from 'lucide-react';

const OrderCard = ({ order }) => {
  const shortId = String(order._id).slice(-6).toUpperCase();
  const isDelivered = order.orderStatus === 'Delivered';

  return (
    <div className="bg-[#161210] border border-white/10 rounded-2xl p-5 shadow-md space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-semibold text-[#f5f0e6]">
          Order #{shortId}{' '}
          <span className="font-normal text-[#a89f91]">
            • {new Date(order.createdAt).toLocaleDateString('en-IN')}
          </span>
        </p>
        <span
          className={`px-3 py-1 rounded-full text-xs font-semibold ${
            isDelivered
              ? 'bg-green-950/60 text-green-400 border border-green-800/50'
              : order.orderStatus === 'Cancelled'
              ? 'bg-red-950/60 text-red-400 border border-red-800/50'
              : 'bg-blue-950/60 text-blue-400 border border-blue-800/50'
          }`}
        >
          {order.orderStatus || 'Placed'}
        </span>
      </div>

      {/* Items */}
      <div className="space-y-3 border-t border-white/10 pt-3">
        {(order.items || []).map((item, idx) => (
          <div
            key={item._id || idx}
            className="flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3 min-w-0">
              {item.image ? (
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-12 h-12 rounded-lg object-cover border border-white/15 shrink-0"
                />
              ) : (
                <div className="w-12 h-12 rounded-lg bg-[#0b0908] border border-white/15 flex items-center justify-center shrink-0">
                  <Package className="w-5 h-5 text-[#e8dec8]/70" />
                </div>
              )}
              <p className="text-sm text-[#f5f0e6] truncate">
                {item.title} × {item.quantity}
              </p>
            </div>
            <span className="text-sm font-semibold text-[#e8dec8] shrink-0">
              ₹{item.priceAtPurchase}
            </span>
          </div>
        ))}
      </div>

      {/* Footer Row */}
      <div className="border-t border-white/10 pt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="text-xs text-[#c8bfb0] space-y-1">
          <p>
            Deliver to:{' '}
            <strong className="text-[#f5f0e6] font-semibold">
              {order.shippingAddress?.recipientName}
            </strong>
            , {order.shippingAddress?.city} ({order.shippingAddress?.pincode})
          </p>
          <p className="text-[#e8dec8] font-medium flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-[#f07b29] shrink-0" />
            {order.currentLocation || 'Order Received - Preparing'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:justify-end">
          <span className="text-sm font-bold text-[#f5f0e6] mr-2">
            Total: ₹{order.finalAmount} ({order.paymentMethod})
          </span>
          <Link
            to={`/order-tracking/${order._id}`}
            state={{ order }}
            className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#e8dec8] hover:bg-white text-[#0b0908] text-xs font-semibold transition"
          >
            <MapPin className="w-3.5 h-3.5" />
            Track Order
          </Link>
          <Link
            to={`/order-bill/${order._id}`}
            state={{ order }}
            className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full border border-white/20 text-[#f5f0e6] hover:bg-white/10 text-xs font-medium transition"
          >
            <FileText className="w-3.5 h-3.5" />
            Bill
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OrderCard;
