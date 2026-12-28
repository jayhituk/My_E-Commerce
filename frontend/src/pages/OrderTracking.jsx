import { useEffect, useState } from 'react';
import { useParams, useLocation, Link } from 'react-router-dom';
import { ArrowLeft, MapPin, CheckCircle2, Clock, FileText } from 'lucide-react';
import API from '../api/axios';

const STATUS_STEPS = ['Placed', 'Customizing', 'Packed', 'Shipped', 'Delivered'];

const OrderTracking = () => {
  const { id } = useParams();
  const location = useLocation();
  const [order, setOrder] = useState(location.state?.order || null);
  const [loading, setLoading] = useState(!location.state?.order);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const res = await API.get(`/orders/${id}`);
        setOrder(res.data?.data || res.data?.order || res.data);
      } catch (err) {
        if (!order) {
          setError(err.response?.data?.message || 'Tracking load nahi ho payi');
        }
      } finally {
        setLoading(false);
      }
    };
    fetchOrder();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center text-gray-500 text-sm">
        Loading tracking details...
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3 px-4">
        <p className="text-sm text-red-600">{error || 'Order not found'}</p>
        <Link to="/orders" className="text-xs font-semibold text-gray-900 underline">
          Back to My Orders
        </Link>
      </div>
    );
  }

  const shortId = String(order._id).slice(-6).toUpperCase();
  const currentStep = STATUS_STEPS.indexOf(order.orderStatus || 'Placed');
  const history = [...(order.trackingHistory || [])].reverse();

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 space-y-6">
      <div className="flex items-center justify-between gap-3">
        <Link
          to="/orders"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-700 hover:text-gray-900"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Orders
        </Link>
        <Link
          to={`/order-bill/${order._id}`}
          state={{ order }}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-gray-300 bg-white text-xs font-semibold text-gray-800 hover:bg-gray-50"
        >
          <FileText className="w-3.5 h-3.5" />
          View Bill
        </Link>
      </div>

      {/* Current Status & Location Card */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs text-gray-500">Order #{shortId}</p>
            <h1 className="text-xl font-bold text-gray-900 mt-0.5">
              Status: {order.orderStatus}
            </h1>
          </div>
          <div className="bg-blue-50 border border-blue-100 rounded-xl px-4 py-2 text-xs text-blue-700 flex items-center gap-2">
            <MapPin className="w-4 h-4 shrink-0" />
            <span>
              <strong>Current Location:</strong>{' '}
              {order.currentLocation || 'Order Received - Preparing'}
            </span>
          </div>
        </div>

        {/* Stepper */}
        <div className="pt-2">
          <div className="flex items-center justify-between">
            {STATUS_STEPS.map((step, idx) => {
              const done = idx <= currentStep;
              return (
                <div key={step} className="flex-1 flex flex-col items-center">
                  <div className="w-full flex items-center">
                    <div
                      className={`h-1 flex-1 ${
                        idx === 0
                          ? 'bg-transparent'
                          : done
                          ? 'bg-green-600'
                          : 'bg-gray-200'
                      }`}
                    />
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                        done
                          ? 'bg-green-600 text-white'
                          : 'bg-white border-2 border-gray-300 text-gray-400'
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    </div>
                    <div
                      className={`h-1 flex-1 ${
                        idx === STATUS_STEPS.length - 1
                          ? 'bg-transparent'
                          : idx < currentStep
                          ? 'bg-green-600'
                          : 'bg-gray-200'
                      }`}
                    />
                  </div>
                  <span
                    className={`text-[11px] mt-2 text-center ${
                      done ? 'text-gray-900 font-semibold' : 'text-gray-400'
                    }`}
                  >
                    {step}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Tracking History Timeline */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6 space-y-4">
        <h2 className="text-base font-bold text-gray-900">Tracking Updates</h2>

        {history.length === 0 ? (
          <p className="text-xs text-gray-500">
            Order placed on{' '}
            {new Date(order.createdAt).toLocaleString('en-IN')}. Agla update
            yahan dikhega.
          </p>
        ) : (
          <div className="space-y-4 border-l-2 border-gray-200 pl-4 ml-2">
            {history.map((entry, idx) => (
              <div key={entry._id || idx} className="relative">
                <span className="w-3 h-3 rounded-full bg-green-600 absolute -left-[23px] top-1" />
                <p className="text-sm font-semibold text-gray-900">
                  {entry.status} —{' '}
                  <span className="text-blue-600 font-medium">
                    {entry.location}
                  </span>
                </p>
                {entry.note && (
                  <p className="text-xs text-gray-600 mt-0.5">{entry.note}</p>
                )}
                <p className="text-[11px] text-gray-400 flex items-center gap-1 mt-1">
                  <Clock className="w-3 h-3" />
                  {new Date(entry.updatedAt).toLocaleString('en-IN')}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderTracking;
