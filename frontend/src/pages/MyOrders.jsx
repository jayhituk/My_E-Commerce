import { useEffect, useState } from "react";
import API from "../api/axios";
import OrderFilterTabs from "../components/orders/OrderFilterTabs";
import OrderCard from "../components/orders/OrderCard";
import Footer from "../components/Footer";

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [activeTab, setActiveTab] = useState("ALL");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await API.get("/orders/my");
        const list = res.data?.data || res.data?.orders || [];
        setOrders(Array.isArray(list) ? list : []);
      } catch (err) {
        setError(err.response?.data?.message || "Orders load nahi ho paye");
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const deliveredOrders = orders.filter((o) => o.orderStatus === "Delivered");
  const pendingOrders = orders.filter(
    (o) => o.orderStatus !== "Delivered" && o.orderStatus !== "Cancelled",
  );

  const filteredOrders =
    activeTab === "DELIVERED"
      ? deliveredOrders
      : activeTab === "PENDING"
        ? pendingOrders
        : orders;

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center text-gray-500 text-sm">
        Loading orders...
      </div>
    );
  }

  return (
    <>
      <div className=" bg-gray-700 " >
        <div className=" max-w-4xl mx-auto px-4 py-8">
          <h1 className="text-2xl font-bold text-white-900 mb-5">My Orders</h1>

          <OrderFilterTabs
            activeTab={activeTab}
            onTabChange={setActiveTab}
            counts={{
              ALL: orders.length,
              PENDING: pendingOrders.length,
              DELIVERED: deliveredOrders.length,
            }}
          />

          {error && (
            <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-xl p-3 mb-4">
              {error}
            </p>
          )}

          {filteredOrders.length === 0 ? (
            <div className="bg-white border border-gray-200 rounded-2xl p-10 text-center text-gray-500 text-sm">
              Card Is Empty  .
            </div>
          ) : (
            <div className="space-y-4">
              {filteredOrders.map((order) => (
                <OrderCard key={order._id} order={order} />
              ))}
            </div>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default MyOrders;
