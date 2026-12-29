import { MapPin, Save, Lock, CheckCircle2 } from 'lucide-react';

const ORDER_STATUSES = [
  'Placed',
  'Customizing',
  'Packed',
  'Shipped',
  'Delivered',
  'Cancelled',
];
const PAYMENT_STATUSES = ['Pending', 'Paid', 'Failed', 'Refunded'];

const AdminOrderControls = ({
  orderId,
  form,
  onChange,
  onSave,
  isSaving,
  isFailed = false,
  isDelivered = false,
}) => {
  const isLocked = isFailed || isDelivered || isSaving;

  return (
    <div className="bg-black rounded-xl p-4 space-y-4">
      {isFailed && (
        <div className="flex items-center gap-2 text-xs text-rose-400 bg-rose-950/40 border border-rose-800/50 rounded-lg px-3 py-2">
          <Lock className="w-3.5 h-3.5 shrink-0" />
          Payment failed — Failed order cannot be updated
        </div>
      )}

      {isDelivered && !isFailed && (
        <div className="flex items-center gap-2 text-xs text-emerald-400 bg-emerald-950/40 border border-emerald-700/50 rounded-lg px-3 py-2">
          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
          Order is delivered — Further updates are locked
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div>
          <label className="block text-[11px] font-semibold text-gray-400 mb-1">
            Order Status
          </label>
          <select
            value={form.orderStatus || 'Placed'}
            onChange={(e) => onChange(orderId, 'orderStatus', e.target.value)}
            disabled={isLocked}
            className="w-full rounded-lg border border-gray-600 bg-gray-700 text-white px-3 py-2 text-xs focus:outline-none focus:border-gray-400 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {ORDER_STATUSES.map((s) => (
              <option key={s} value={s} className="bg-gray-700 text-white">
                {s}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-[11px] font-semibold text-gray-400 mb-1">
            Payment Status
          </label>
          <select
            value={form.paymentStatus || 'Pending'}
            onChange={(e) => onChange(orderId, 'paymentStatus', e.target.value)}
            disabled={isLocked}
            className="w-full rounded-lg border border-gray-600 bg-gray-700 text-white px-3 py-2 text-xs focus:outline-none focus:border-gray-400 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {PAYMENT_STATUSES.map((s) => (
              <option key={s} value={s} className="bg-gray-700 text-white">
                {s}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label className="block text-[11px] font-semibold text-gray-400 mb-1">
            Current Location
          </label>
          <div className="relative">
            <MapPin className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="e.g. Dispatched from Bhopal Hub"
              value={form.currentLocation || ''}
              onChange={(e) =>
                onChange(orderId, 'currentLocation', e.target.value)
              }
              disabled={isLocked}
              className="w-full rounded-lg border border-gray-600 bg-gray-800 text-white placeholder-gray-400 pl-8 pr-3 py-2 text-xs focus:outline-none focus:border-gray-400 disabled:opacity-50 disabled:cursor-not-allowed"
            />
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
        <input
          type="text"
          placeholder="Optional note (e.g. Courier partner BlueDart)"
          value={form.note || ''}
          onChange={(e) => onChange(orderId, 'note', e.target.value)}
          disabled={isLocked}
          className="flex-1 rounded-lg border border-gray-600 bg-gray-800 text-white placeholder-gray-400 px-3 py-2 text-xs focus:outline-none focus:border-gray-400 disabled:opacity-50 disabled:cursor-not-allowed"
        />
        <button
          onClick={() => onSave(orderId)}
          disabled={isLocked}
          className={`inline-flex items-center justify-center gap-1.5 px-5 py-2 rounded-lg text-white text-xs font-semibold disabled:cursor-not-allowed cursor-pointer ${
            isDelivered && !isFailed
              ? 'bg-emerald-700/70 opacity-80'
              : 'bg-gray-700 hover:bg-gray-600 disabled:opacity-40'
          }`}
        >
          {isFailed ? (
            <>
              <Lock className="w-3.5 h-3.5" />
              Update Locked
            </>
          ) : isDelivered ? (
            <>
              <CheckCircle2 className="w-3.5 h-3.5" />
              Delivered
            </>
          ) : (
            <>
              <Save className="w-3.5 h-3.5" />
              {isSaving ? 'Saving...' : 'Update Order'}
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default AdminOrderControls;
