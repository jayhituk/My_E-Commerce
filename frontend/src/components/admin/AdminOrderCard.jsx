import AdminOrderControls from "./AdminOrderControls";

const AdminOrderCard = ({ order, form, onChange, onSave, isSaving }) => {
  const shortId = String(order._id).slice(-6).toUpperCase();
  const isFailed =
    order.paymentStatus === "Failed" || order.orderStatus === "Failed";
    const isDelivered = order.orderStatus?.toLowerCase() === 'delivered';

  return (
    <div className="bg-black text-white border border-gray-700 rounded-2xl p-5 space-y-4">
      <div className="bg-gray-800 rounded-xl px-4 py-3 flex flex-wrap items-start justify-between gap-3 border border-gray-700">
        <div>
          <p className="font-bold text-white">
            Order #{shortId}{" "}
            <span className="text-xs font-normal text-gray-400">
              • {new Date(order.createdAt).toLocaleString("en-IN")}
            </span>
          </p>
          <p className="text-xs text-gray-300 mt-0.5">
            {order.shippingAddress?.recipientName} •{" "}
            {order.shippingAddress?.recipientPhone} •{" "}
            {order.shippingAddress?.city} ({order.shippingAddress?.pincode})
          </p>
        </div>
        <div className="text-right">
          <p className="font-bold text-white">₹{order.finalAmount}</p>
          <p className="text-xs text-gray-400">{order.paymentMethod}</p>
        </div>
      </div>

      <AdminOrderControls
        orderId={order._id}
        form={form}
        onChange={onChange}
        onSave={onSave}
        isSaving={isSaving}
        isFailed={isFailed}
        isDelivered={isDelivered}
      />
    </div>
  );
};

export default AdminOrderCard;
