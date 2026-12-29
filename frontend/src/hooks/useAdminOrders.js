import { useEffect, useState } from 'react';
import API from '../api/axios';

export const useAdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [edits, setEdits] = useState({});
  const [savingId, setSavingId] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAllOrders = async () => {
      try {
        const res = await API.get('/orders/admin/all');
        const list = res.data?.data || [];
        setOrders(Array.isArray(list) ? list : []);

        const initialEdits = {};
        list.forEach((o) => {
          initialEdits[o._id] = {
            orderStatus: o.orderStatus || 'Placed',
            paymentStatus: o.paymentStatus || 'Pending',
            currentLocation: o.currentLocation || '',
            note: '',
          };
        });
        setEdits(initialEdits);
      } catch (err) {
        alert(err.response?.data?.message || 'Failed to load orders.');
      }
      finally { setLoading(false); } 
    };

    fetchAllOrders();
  }, []);

  const handleChange = (orderId, field, value) => {
    setEdits((prev) => ({
      ...prev,
      [orderId]: { ...prev[orderId], [field]: value },
    }));
  };

  const handleSave = async (orderId) => {
    const targetOrder = orders.find((o) => o._id === orderId);
    if (
      targetOrder?.paymentStatus === 'Failed' ||
      targetOrder?.orderStatus === 'Failed'
    ) {
      alert('Failed orders cannot be updated.');
      return;
    }

    setSavingId(orderId);
    try {
      const payload = edits[orderId];
      const res = await API.put(`/orders/admin/${orderId}/status`, payload);
      const updated = res.data?.data;

      setOrders((prev) =>
        prev.map((o) => (o._id === orderId ? { ...o, ...updated } : o))
      );
      setEdits((prev) => ({
        ...prev,
        [orderId]: { ...prev[orderId], note: '' },
      }));
      alert(`Order #${String(orderId).slice(-6).toUpperCase()} updated successfully!`);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update order.');
    }finally { setSavingId(''); } 
  };

  return { orders, edits, savingId, loading, handleChange, handleSave };
};
