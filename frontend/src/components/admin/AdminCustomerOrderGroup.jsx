import { useState } from 'react';
import { User, Phone, Mail, ChevronDown, ChevronUp } from 'lucide-react';
import AdminOrderCard from './AdminOrderCard';

const AdminCustomerOrderGroup = ({
  customer,
  orders,
  edits,
  onChange,
  onSave,
  savingId,
}) => {
  const [expanded, setExpanded] = useState(true);

  const deliveredCount = orders.filter((o) => o.orderStatus === 'Delivered').length;
  const cancelledCount = orders.filter((o) => o.orderStatus === 'Cancelled').length;
  const pendingCount = orders.length - deliveredCount - cancelledCount;
  const totalSpent = orders.reduce(
    (sum, o) => sum + (Number(o.finalAmount) || 0),
    0
  );

  return (
    <div className="bg-gray-50 border border-gray-200 rounded-2xl overflow-hidden">
      {/* Customer Summary Header */}
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        className="w-full bg-white px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-200 text-left cursor-pointer hover:bg-gray-50 transition"
      >
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <User className="w-4 h-4 text-gray-500" />
            <h2 className="text-sm font-bold text-gray-900">
              {customer.name}
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-[11px] text-gray-500">
            {customer.phone && (
              <span className="inline-flex items-center gap-1">
                <Phone className="w-3 h-3" />
                {customer.phone}
              </span>
            )}
            {customer.email && (
              <span className="inline-flex items-center gap-1">
                <Mail className="w-3 h-3" />
                {customer.email}
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:justify-end">
          <span className="px-2.5 py-1 rounded-full bg-gray-100 text-gray-700 text-[11px] font-semibold">
            All: {orders.length}
          </span>
          <span className="px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 text-[11px] font-semibold">
            Pending: {pendingCount}
          </span>
          <span className="px-2.5 py-1 rounded-full bg-green-50 text-green-700 text-[11px] font-semibold">
            Delivered: {deliveredCount}
          </span>
          <span className="text-xs font-bold text-gray-900 ml-1">
            ₹{totalSpent}
          </span>
          {expanded ? (
            <ChevronUp className="w-4 h-4 text-gray-400" />
          ) : (
            <ChevronDown className="w-4 h-4 text-gray-400" />
          )}
        </div>
      </button>

      {/* Customer's Orders List */}
      {expanded && (
        <div className="p-4 space-y-3">
          {orders.map((order) => (
            <AdminOrderCard
              key={order._id}
              order={order}
              form={edits[order._id] || {}}
              onChange={onChange}
              onSave={onSave}
              isSaving={savingId === order._id}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminCustomerOrderGroup;
