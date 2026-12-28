import { Link } from 'react-router-dom';
import { MapPin, FileText, Package } from 'lucide-react';

const OrderCard = ({ order }) => {
  const shortId = String(order._id).slice(-6).toUpperCase();
  const isDelivered = order.orderStatus === 'Delivered';

  return (
    <div className="bg-gray-500 border border-gray-200 rounded-2xl p-5 shadow-xs space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-semibold text-white">
          Order #{shortId}{' '}
          <span className="font-normal text-white">
            • {new Date(order.createdAt).toLocaleDateString('en-IN')}
          </span>
        </p>
        <span
          className={`px-3 py-1 rounded-full text-xs font-semibold ${
            isDelivered
              ? 'bg-green-50 text-green-700'
              : order.orderStatus === 'Cancelled'
              ? 'bg-red-50 text-red-600'
              : 'bg-blue-50 text-blue-600'
          }`}
        >
          {order.orderStatus || 'Placed'}
        </span>
      </div>

      {/* Items */}
      <div className="space-y-3 border-t border-gray-100 pt-3">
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
                  className="w-12 h-12 rounded-lg object-cover border border-gray-200 shrink-0"
                />
              ) : (
                <div className="w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center shrink-0">
                  <Package className="w-5 h-5 text-white" />
                </div>
              )}
              <p className="text-sm text-white truncate">
                {item.title} × {item.quantity}
              </p>
            </div>
            <span className="text-sm font-semibold text-white shrink-0">
              ₹{item.priceAtPurchase}
            </span>
          </div>
        ))}
      </div>

      {/* Footer Row */}
      <div className="border-t border-gray-200 pt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="text-xs text-white space-y-0.5">
          <p>
            Deliver to:{' '}
            <strong className="text-white font-semibold">
              {order.shippingAddress?.recipientName}
            </strong>
            , {order.shippingAddress?.city} ({order.shippingAddress?.pincode})
          </p>
          <p className="text-black font-medium flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5" />
            {order.currentLocation || 'Order Received - Preparing'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:justify-end">
          <span className="text-sm font-bold text-gray-900 mr-2">
            Total: ₹{order.finalAmount} ({order.paymentMethod})
          </span>
          <Link
            to={`/order-tracking/${order._id}`}
            state={{ order }}
            className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-gray-900 hover:bg-black text-white text-xs font-medium transition"
          >
            <MapPin className="w-3.5 h-3.5" />
            Track Order
          </Link>
          <Link
            to={`/order-bill/${order._id}`}
            state={{ order }}
            className="inline-flex items-center text-white gap-1 px-3.5 py-1.5 rounded-full border border-gray-300 
            hover:bg-gray-700  text-xs font-medium transition"
          >
            <FileText className="text-white w-3.5 h-3.5" />
            Bill
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OrderCard;
