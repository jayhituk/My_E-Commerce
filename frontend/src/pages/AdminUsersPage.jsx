import { useCallback, useEffect, useState } from "react";
import {
  getAllCustomers,
  updateCustomer,
  toggleBlockCustomer,
  deleteCustomer,
  getAllAdmins,
  updateAdmin,
  toggleBlockAdmin,
  deleteAdmin,
} from "../services/adminApi";
import EditUserModal from "../components/EditUserModal";

export default function AdminUsersPage() {
  const [tab, setTab] = useState("customers"); // "customers" | "admins"
  const [search, setSearch] = useState("");
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [editingUser, setEditingUser] = useState(null);

  const fetchUsers = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
      const res =
        tab === "customers"
          ? await getAllCustomers(search)
          : await getAllAdmins(search);
      setUsers(res.data?.data || []);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load records.");
    } finally {
      setLoading(false);
    }
  }, [search, tab]);

  useEffect(() => {
    const timer = setTimeout(fetchUsers, 300);
    return () => clearTimeout(timer);
  }, [fetchUsers]);

  const handleSaveEdit = async (id, payload) => {
    const res =
      tab === "customers"
        ? await updateCustomer(id, payload)
        : await updateAdmin(id, payload);

    const updated = res.data?.data;
    if (updated) {
      setUsers((prev) => prev.map((u) => (u._id === id ? updated : u)));
    }
  };

  const handleToggleBlock = async (id) => {
    try {
      setError("");
      if (tab === "customers") {
        await toggleBlockCustomer(id);
      } else {
        await toggleBlockAdmin(id);
      }
      setUsers((prev) =>
        prev.map((u) => (u._id === id ? { ...u, isBlocked: !u.isBlocked } : u))
      );
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update block status.");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this account?")) return;
    try {
      setError("");
      if (tab === "customers") {
        await deleteCustomer(id);
      } else {
        await deleteAdmin(id);
      }
      setUsers((prev) => prev.filter((u) => u._id !== id));
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete account.");
    }
  };

  return (
    <div className="mx-auto max-w-6xl p-6">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-2xl font-bold text-gray-900">
          {tab === "customers" ? "Manage Customers" : "Manage Admins"}
        </h2>
        <span className="text-sm text-gray-500">
          Total: <strong className="text-gray-800">{users.length}</strong>
        </span>
      </div>

      {/* Tabs & Search */}
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <div className="inline-flex rounded-lg border border-gray-200 bg-gray-100 p-1">
          <button
            onClick={() => setTab("customers")}
            className={`rounded-md px-4 py-1.5 text-sm font-medium transition ${
              tab === "customers"
                ? "bg-white text-blue-600 shadow-sm"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Customers
          </button>
          <button
            onClick={() => setTab("admins")}
            className={`rounded-md px-4 py-1.5 text-sm font-medium transition ${
              tab === "admins"
                ? "bg-white text-blue-600 shadow-sm"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Admins
          </button>
        </div>

        <input
          type="text"
          placeholder="Search by name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="min-w-[220px] flex-1 rounded-lg border border-gray-300 px-3.5 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
        />
      </div>

      {error && (
        <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {loading ? (
        <div className="rounded-xl border border-gray-200 bg-white py-12 text-center text-sm text-gray-500">
          Loading...
        </div>
      ) : users.length === 0 ? (
        <div className="rounded-xl border border-gray-200 bg-white py-12 text-center text-sm text-gray-500">
          No {tab} found.
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-gray-200 bg-gray-50 text-xs uppercase tracking-wider text-gray-600">
              <tr>
                <th className="px-4 py-3 font-semibold">Name</th>
                <th className="px-4 py-3 font-semibold">Email</th>
                <th className="px-4 py-3 font-semibold">Phone</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {users.map((user) => (
                <tr key={user._id} className="hover:bg-gray-50/70">
                  <td className="px-4 py-3 font-medium text-gray-900">
                    {user.fullName?.firstname} {user.fullName?.lastname}
                  </td>
                  <td className="px-4 py-3 text-gray-600">{user.email}</td>
                  <td className="px-4 py-3 text-gray-600">
                    {user.PhoneNumber || "-"}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        user.isBlocked
                          ? "bg-red-100 text-red-700"
                          : "bg-green-100 text-green-700"
                      }`}
                    >
                      {user.isBlocked ? "Blocked" : "Active"}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setEditingUser(user)}
                        className="rounded-md border border-gray-300 bg-white px-2.5 py-1 text-xs font-medium text-gray-700 hover:bg-gray-100"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleToggleBlock(user._id)}
                        className={`rounded-md border px-2.5 py-1 text-xs font-medium transition ${
                          user.isBlocked
                            ? "border-green-200 bg-green-50 text-green-700 hover:bg-green-100"
                            : "border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100"
                        }`}
                      >
                        {user.isBlocked ? "Unblock" : "Block"}
                      </button>
                      <button
                        onClick={() => handleDelete(user._id)}
                        className="rounded-md border border-red-200 bg-red-50 px-2.5 py-1 text-xs font-medium text-red-700 hover:bg-red-100"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <EditUserModal
        key={editingUser?._id || "closed"}
        user={editingUser}
        roleLabel={tab === "customers" ? "Customer" : "Admin"}
        onClose={() => setEditingUser(null)}
        onSave={handleSaveEdit}
      />
    </div>
  );
}
