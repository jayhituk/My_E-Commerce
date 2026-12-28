import { useEffect, useState } from 'react';
import { useParams, Link, useLocation } from 'react-router-dom';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';
import OrderBillActions from '../components/orderBill/OrderBillActions';
import OrderInvoiceCard from '../components/orderBill/OrderInvoiceCard';


const STORE_PHONE = import.meta.env.VITE_STORE_PHONE;
const STORE_EMAIL = import.meta.env.VITE_STORE_EMAIL; // apna exact email daal lein

const OrderBill = () => {
  const { id } = useParams();
  const location = useLocation();
  const { user } = useAuth();

  const [order, setOrder] = useState(location.state?.order || null);
  const [loading, setLoading] = useState(!location.state?.order);
  const [error, setError] = useState('');
  const [waClicked, setWaClicked] = useState(false);

  useEffect(() => {
    if (order) return;

    const fetchOrder = async () => {
      try {
        const res = await API.get(`/orders/${id}`);
        const data = res.data?.order || res.data?.data || res.data;
        setOrder(data);
      } catch (err) {
        setError(err.response?.data?.message || 'Order bill load nahi ho paya');
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [id, order]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#fcf9f2] text-[#1f1c18] flex items-center justify-center">
        <p className="text-sm text-[#6b6257]">Loading your order bill...</p>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="min-h-screen bg-[#fcf9f2] text-[#1f1c18] flex flex-col items-center justify-center gap-4 px-4 text-center">
        <p className="text-sm text-red-600">{error || 'Order not found'}</p>
        <Link
          to="/"
          className="px-5 py-2.5 rounded-full bg-[#1f1c18] text-white text-xs font-medium"
        >
          Back to Home
        </Link>
      </div>
    );
  }

  const orderRef = `JKG-${String(order._id || id).slice(-6).toUpperCase()}`;
  const formattedDate = order.createdAt
    ? new Date(order.createdAt).toLocaleString('en-IN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: 'numeric',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      })
    : new Date().toLocaleString('en-IN');

  const itemsList = order.items || [];
  const addr = order.shippingAddress || {};

  const itemLines = itemsList
    .map(
      (item) =>
        `• ${item.title} x${item.quantity} = ₹${item.priceAtPurchase}${
          item.customizationData?.customText
            ? ` (Note: ${item.customizationData.customText})`
            : ''
        }`
    )
    .join('\n');

  const waMessage = encodeURIComponent(
    `*New Order - JK Gift Store*\n` +
      `Order Ref: #${orderRef}\n` +
      `Payment: ${order.paymentMethod} (${order.paymentStatus})\n\n` +
      `*Items:*\n${itemLines}\n\n` +
      `*Total: ₹${order.finalAmount}*\n\n` +
      `*Delivery Address:*\n${addr.recipientName}\n${addr.recipientPhone}\n${addr.street}, ${addr.city}, ${addr.state} - ${addr.pincode}`
  );

  const waUrl = `https://wa.me/${STORE_PHONE}?text=${waMessage}`;

  const handlePrint = () => window.print();
  const handleWhatsApp = () => {
    setWaClicked(true);
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-[#fcf9f2] py-8 px-4 print:bg-white print:p-0">
      <div className="max-w-3xl mx-auto space-y-6">
        
         <OrderBillActions
          orderRef={orderRef}
          waClicked={waClicked}
          onPrint={handlePrint}
          onWhatsApp={handleWhatsApp}
        />
        <OrderInvoiceCard
          order={order}
          orderRef={orderRef}
          formattedDate={formattedDate}
          userEmail={user?.email}
          storePhone={STORE_PHONE}
          storeEmail={STORE_EMAIL}
        />
       
      </div>
      
    </div>
  );
};

export default OrderBill;
