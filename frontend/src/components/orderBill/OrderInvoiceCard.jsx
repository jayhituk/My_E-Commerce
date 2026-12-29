import { CheckCircle2 } from 'lucide-react';

const OrderInvoiceCard = ({
  order,
  orderRef,
  formattedDate,
  userEmail,
  storePhone,
  storeEmail,
}) => {
  const itemsList = order.items || [];
  const addr = order.shippingAddress || {};

  const isCancelled = order.orderStatus === 'Cancelled';
  const isFailed = order.paymentStatus === 'Failed';
  const isConfirmed =
    !isCancelled &&
    !isFailed &&
    (order.paymentStatus === 'Paid' ||
      order.paymentMethod === 'COD' ||
      ['Placed', 'Customizing', 'Packed', 'Shipped', 'Delivered'].includes(
        order.orderStatus
      ));

  return (
    <div className="bg-white border border-[#e7dfd1] rounded-2xl p-6 sm:p-10 shadow-sm print:border-none print:shadow-none print:rounded-none">
      {/* Order Confirmed Banner */}
      {isConfirmed && (
        <div className="mb-6 flex items-center gap-3 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-green-800">
          <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0" />
          <div>
            <p className="text-sm font-bold leading-tight">Order Confirmed</p>
            <p className="text-xs text-green-700 mt-0.5">
              Thank you! Your order #{orderRef} has been confirmed and is being
              prepared.
            </p>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-[#ece4d7]">
        <div>
          <h2 className="font-serif text-2xl font-bold tracking-wide text-[#1f1c18]">
            JK GIFT STORE
          </h2>
          <p className="text-[11px] font-semibold tracking-widest uppercase text-[#c9382b] mt-0.5">
            Personalized &amp; Luxury Gifts
          </p>
          {(storePhone || storeEmail) && (
            <p className="text-xs text-[#5f574d] mt-2">
              {storePhone && `Phone: +${storePhone}`}
              {storePhone && storeEmail && ' • '}
              {storeEmail && `Email: ${storeEmail}`}
            </p>
          )}
        </div>

        <div className="sm:text-right">
          <p className="text-[11px] font-bold tracking-wider uppercase text-[#c9382b]">
            Final Order Bill
          </p>
          <p className="font-serif text-xl font-bold text-[#1f1c18] mt-0.5">
            #{orderRef}
          </p>
          <p className="text-xs text-[#5f574d] mt-1">{formattedDate}</p>
        </div>
      </div>

      {/* Customer Details & Order Summary */}
      <div className="grid sm:grid-cols-2 gap-6 py-6 border-b border-[#ece4d7] text-xs">
        <div className="space-y-1">
          <p className="text-[10px] font-bold tracking-wider uppercase text-[#6e665c] mb-1.5">
            Customer Details
          </p>
          <p className="font-bold text-sm text-[#1f1c18]">
            {addr.recipientName}
          </p>
          <p className="text-[#4a433b]">{addr.recipientPhone}</p>
          {userEmail && <p className="text-[#4a433b]">{userEmail}</p>}
          <p className="text-[#5f574d] pt-1 leading-relaxed">
            {addr.street}, {addr.city}, {addr.state} - {addr.pincode}
          </p>
        </div>

        <div className="sm:text-right space-y-1">
          <p className="text-[10px] font-bold tracking-wider uppercase text-[#6e665c] mb-1.5">
            Order Summary
          </p>
          <p className="text-[#4a433b]">
            Payment Method:{' '}
            <strong className="text-[#1f1c18]">
              {order.paymentMethod || 'ONLINE'}
            </strong>
          </p>
          <p className="text-[#4a433b]">
            Payment Status:{' '}
            <strong
              className={
                order.paymentStatus === 'Paid'
                  ? 'text-green-700'
                  : 'text-[#c9382b]'
              }
            >
              {order.paymentStatus}
            </strong>
          </p>
          <p className="text-[#4a433b]">
            Order Reference:{' '}
            <strong className="text-[#1f1c18]">{orderRef}</strong>
          </p>
          {order.razorpayPaymentId && (
            <p className="text-[#6e665c] text-[11px]">
              Txn ID: {order.razorpayPaymentId}
            </p>
          )}
        </div>
      </div>

      {/* Items Table */}
      <div className="py-6 border-b border-[#ece4d7] overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="text-[10px] font-bold tracking-wider uppercase text-[#6e665c] border-b border-[#ece4d7]">
              <th className="pb-3">Item</th>
              <th className="pb-3 text-center">Qty</th>
              <th className="pb-3 text-right">Unit Price</th>
              <th className="pb-3 text-right">Total</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#f2ece1]">
            {itemsList.map((item, idx) => {
              const qty = item.quantity || 1;
              const rowTotal = item.priceAtPurchase || 0;
              const unitPrice = Math.round(rowTotal / qty);

              return (
                <tr key={item._id || idx}>
                  <td className="py-3.5 pr-4">
                    <p className="font-semibold text-[#1f1c18] text-sm">
                      {item.title}
                    </p>
                    {item.variantLabel && (
                      <p className="text-[11px] text-[#6e665c]">
                        Variant: {item.variantLabel}
                      </p>
                    )}
                    {item.customizationData?.customText && (
                      <p className="text-[11px] text-[#6e665c]">
                        Note: &ldquo;{item.customizationData.customText}&rdquo;
                      </p>
                    )}
                    {item.customizationData?.includeGiftWrap && (
                      <p className="text-[11px] text-green-700">
                        + Luxury Gift Wrap
                      </p>
                    )}
                  </td>
                  <td className="py-3.5 text-center text-[#4a433b]">{qty}</td>
                  <td className="py-3.5 text-right text-[#4a433b]">
                    ₹{unitPrice}
                  </td>
                  <td className="py-3.5 text-right font-semibold text-[#1f1c18]">
                    ₹{rowTotal}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Totals Breakdown */}
      <div className="pt-6 flex justify-end">
        <div className="w-full sm:w-64 space-y-2 text-xs text-[#4a433b]">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span className="font-medium text-[#1f1c18]">
              ₹{order.totalAmount}
            </span>
          </div>
          <div className="flex justify-between">
            <span>Delivery Charge</span>
            <span className="font-medium text-[#1f1c18]">
              {order.deliveryCharge > 0 ? `₹${order.deliveryCharge}` : 'Free'}
            </span>
          </div>
          <div className="flex justify-between items-baseline pt-3 mt-2 border-t border-[#d8cebe]">
            <span className="font-serif font-bold text-base text-[#1f1c18]">
              Grand Total (INR)
            </span>
            <span className="font-serif font-bold text-xl text-[#c9382b]">
              ₹{order.finalAmount}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderInvoiceCard;
