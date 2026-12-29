import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api/axios";
import ProfileHeader from "../components/profile/ProfileHeader";
import ProfileDetails from "../components/profile/ProfileDetails";
import ProfileAddresses from "../components/profile/ProfileAddresses";
import ProfileQuickLinks from "../components/profile/ProfileQuickLinks";
import { useAuth } from "../context/useAuth";

const ADMIN_ROLES = ["superadmin", "admin", "manager"];

const UserProfile = () => {
  const { logout } = useAuth();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await API.get("/users/profile");
        setUser(res.data?.user || res.data?.data || res.data);
      } catch (err) {
        setError(err.response?.data?.message || "Profile load nahi ho paya");
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleSaveProfile = async (payload) => {
    setSaving(true);
    setMessage("");
    try {
      const res = await API.put("/users/profile", payload);
      setUser(res.data?.data || user);
      setMessage("Profile updated successfully!");
      return true;
    } catch (err) {
      setMessage(err.response?.data?.message || "Profile update fail hua");
      return false;
    } finally {
      setSaving(false);
    }
  };

  const handleAddAddress = async (payload) => {
    setSaving(true);
    setMessage("");
    try {
      const res = await API.post("/users/addresses", payload);
      setUser(res.data?.data);
      setMessage("Address added!");
      return true;
    } catch (err) {
      setMessage(err.response?.data?.message || "Address add fail hua");
      return false;
    } finally {
      setSaving(false);
    }
  };

  const handleUpdateAddress = async (addressId, payload) => {
    setSaving(true);
    setMessage("");
    try {
      const res = await API.put(`/users/addresses/${addressId}`, payload);
      setUser(res.data?.data);
      setMessage("Address updated!");
      return true;
    } catch (err) {
      setMessage(err.response?.data?.message || "Address update fail hua");
      return false;
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteAddress = async (addressId) => {
    setSaving(true);
    setMessage("");
    try {
      const res = await API.delete(`/users/addresses/${addressId}`);
      setUser(res.data?.data);
      setMessage("Address deleted!");
    } catch (err) {
      setMessage(err.response?.data?.message || "Address delete fail hua");
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0b0908] text-[#f5f0e6] flex items-center justify-center">
        <p className="text-sm text-[#a89f91]">Loading profile...</p>
      </div>
    );
  }

  if (error || !user) {
    return (
      <div className="min-h-screen bg-[#0b0908] text-[#f5f0e6] flex items-center justify-center px-6">
        <div className="max-w-md w-full rounded-2xl bg-[#161210] border border-[#e8dec8]/15 p-8 text-center space-y-4">
          <p className="text-sm text-rose-400">
            {error || "Profile dekhne ke liye pehle login karein."}
          </p>
          <Link
            to="/login"
            className="inline-block px-6 py-2.5 rounded-full bg-[#e8dec8] text-[#0b0908] text-xs font-semibold hover:bg-white transition"
          >
            Go to Login
          </Link>
        </div>
      </div>
    );
  }

  const fullName =
    typeof user.fullName === "object"
      ? `${user.fullName.firstname || ""} ${user.fullName.lastname || ""}`.trim()
      : user.fullName || "Guest User";

  const initials = fullName
    .split(" ")
    .filter(Boolean)
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="min-h-screen bg-[#0b0908] text-[#f5f0e6] py-12 px-6">
      <div className="max-w-3xl mx-auto space-y-6">
        <ProfileHeader
          fullName={fullName}
          initials={initials}
          role={user.role}
          isVerified={user.isVerified}
          onLogout={handleLogout}
        />

        {message && (
          <div className="text-xs font-medium bg-[#161210] border border-[#e8dec8]/30 text-[#e8dec8] px-4 py-2.5 rounded-xl">
            {message}
          </div>
        )}

        <ProfileDetails
          user={user}
          onSaveProfile={handleSaveProfile}
          saving={saving}
        />

        <ProfileAddresses
          addresses={user.addresses || []}
          onAdd={handleAddAddress}
          onUpdate={handleUpdateAddress}
          onDelete={handleDeleteAddress}
          saving={saving}
        />

        <ProfileQuickLinks
          isAdmin={ADMIN_ROLES.includes((user.role || "").toLowerCase())}
        />
      </div>
    </div>
  );
};

export default UserProfile;
