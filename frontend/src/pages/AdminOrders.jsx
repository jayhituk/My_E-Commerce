import { useMemo, useState } from "react";
import { useAdminOrders } from "../hooks/useAdminOrders";
import {
  filterOrders,
  getOrderCounts,
  groupOrdersByCustomer,
} from "../utils/adminOrderHelpers";
import AdminOrderFilters from "../components/admin/AdminOrderFilters";
import AdminOrderCard from "../components/admin/AdminOrderCard";
import AdminCustomerOrderGroup from "../components/admin/AdminCustomerOrderGroup";

const AdminOrders = () => {
  const { orders, edits, savingId, loading, handleChange, handleSave } =
    useAdminOrders();
  const [viewMode, setViewMode] = useState("ALL_LIST"); // 'ALL_LIST' | 'BY_CUSTOMER'
  const [activeTab, setActiveTab] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState("");

  const counts = useMemo(() => getOrderCounts(orders), [orders]);

  const filteredOrders = useMemo(
    () => filterOrders(orders, activeTab, searchQuery),
    [orders, activeTab, searchQuery],
  );

  const groupedCustomers = useMemo(
    () => groupOrdersByCustomer(filteredOrders),
    [filteredOrders],
  );

  return (
    <div className="min-h-screen bg-gray-500">
      <div className="max-w-5xl mx-auto px-4 py-8 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-white">
              Admin Order Management
            </h1>
            <p className="text-xs text-gray-200 mt-0.5">
              Customers: {groupedCustomers.length} • Showing:{" "}
              {filteredOrders.length} / {orders.length} Orders
            </p>
          </div>

          {/* View Mode Toggle */}
          <div className="inline-flex rounded-lg bg-black/40 border border-white/15 p-1 text-xs">
            <button
              onClick={() => setViewMode("ALL_LIST")}
              className={`px-3 py-1.5 rounded-md font-medium transition cursor-pointer ${
                viewMode === "ALL_LIST"
                  ? "bg-[#e8dec8] text-[#0b0908]"
                  : "text-gray-200 hover:text-white"
              }`}
            >
              All Orders
            </button>
            <button
              onClick={() => setViewMode("BY_CUSTOMER")}
              className={`px-3 py-1.5 rounded-md font-medium transition cursor-pointer ${
                viewMode === "BY_CUSTOMER"
                  ? "bg-[#e8dec8] text-[#0b0908]"
                  : "text-gray-200 hover:text-white"
              }`}
            >
              By Customer
            </button>
          </div>
        </div>

        <AdminOrderFilters
          key={searchQuery}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          counts={counts}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        {loading ? (
          <div className="bg-[#161210] border border-white/10 rounded-2xl p-10 text-center text-[#e8dec8] text-sm animate-pulse">
            Loading orders...
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="bg-[#161210] border border-white/10 rounded-2xl p-10 text-center text-gray-400 text-sm">
            No orders found for this filter/search.
          </div>
        ) : viewMode === "ALL_LIST" ? (
          <div className="space-y-4">
            {filteredOrders.map((order) => (
              <AdminOrderCard
                key={order._id}
                order={order}
                form={edits[order._id] || {}}
                onChange={handleChange}
                onSave={handleSave}
                isSaving={savingId === order._id}
              />
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {groupedCustomers.map(({ customer, orders: customerOrders }) => (
              <AdminCustomerOrderGroup
                key={customer.key}
                customer={customer}
                orders={customerOrders}
                edits={edits}
                onChange={handleChange}
                onSave={handleSave}
                savingId={savingId}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminOrders;
