import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api/axios';
import EmptyCart from '../components/cart/EmptyCart';
import CartItemCard from '../components/cart/CartItemCard';
import CartOrderSummary from '../components/cart/CartOrderSummary';
import Footer from "../components/Footer";

const Cart = () => {
  const [cart, setCart] = useState({ items: [], totalPrice: 0 });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const fetchCart = async () => {
    try {
      const res = await API.get('/cart');
      const data = res.data?.data || { items: [], totalPrice: 0 };
      setCart({
        items: Array.isArray(data.items) ? data.items : [],
        totalPrice: data.totalPrice || 0,
      });
    } catch (err) {
      setError(err.response?.data?.message || 'Cart not load ');
      }
  };

  useEffect(() => {
    let cancelled = false;

    const loadCart = async () => {
      try {
        const res = await API.get('/cart');
        if (cancelled) return;
        const data = res.data?.data || { items: [], totalPrice: 0 };
        setCart({
          items: Array.isArray(data.items) ? data.items : [],
          totalPrice: data.totalPrice || 0,
        });
      } catch (err) {
        if (!cancelled) {
          setError(err.response?.data?.message || 'Cart not load ');
        }
      }
    };

    loadCart();
    return () => {
      cancelled = true;
    };
  }, []);

  const updateQty = async (item, delta) => {
    const nextQty = (item.quantity || 1) + delta;
    if (nextQty < 1) return;

    try {
      await API.put(`/cart/item/${item._id}`, { quantity: nextQty });
      fetchCart();
    } catch (err) {
      setError(err.response?.data?.message || 'Not Updated Quantity ');
    }
  };

  const removeItem = async (itemId) => {
    try {
      await API.delete(`/cart/item/${itemId}`);
      fetchCart();
    } catch (err) {
      setError(err.response?.data?.message || 'Item not remove ');
    }
  };

 

  const { items, totalPrice: grandTotal } = cart;

  return (
    <div className="min-h-screen bg-[#0b0908] text-[#f5f0e6] py-12 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="font-luxury text-3xl sm:text-4xl text-[#f5f0e6]">
            Your Gift Cart
          </h1>
          {items.length > 0 && (
            <span className="text-xs text-[#a89f91]">
              {items.length} {items.length === 1 ? 'item' : 'items'}
            </span>
          )}
        </div>

        {error && (
          <p className="text-xs text-rose-400 bg-rose-950/40 border border-rose-800/50 rounded-xl p-3 mb-5">
            {error}
          </p>
        )}

        {items.length === 0 ? (
          <EmptyCart />
        ) : (
          <div className="grid lg:grid-cols-[1fr_340px] gap-8 items-start py-5">
            <div className="space-y-4">
              {items.map((item) => (
                <CartItemCard
                  key={item._id}
                  item={item}
                  onUpdateQty={updateQty}
                  onRemove={removeItem}
                />
              ))}
            </div>

            <CartOrderSummary
              grandTotal={grandTotal}
              onCheckout={() => navigate('/checkout')}
            />
          </div>
        )}
      </div>
      <Footer/>
    </div>
  );
};

export default Cart;
