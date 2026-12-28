import { useState } from 'react';
import { Mail, Phone, User, Pencil, Check, X } from 'lucide-react';

const ProfileDetails = ({ user, onSaveProfile, saving }) => {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    firstname: user.fullName?.firstname || '',
    lastname: user.fullName?.lastname || '',
    PhoneNumber: user.PhoneNumber || '',
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const ok = await onSaveProfile(form);
    if (ok) setEditing(false);
  };

  return (
    <div className="rounded-2xl bg-[#161210] border border-white/10 p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-luxury text-xl text-[#e8dec8]">Account Details</h2>
        {!editing && (
          <button
            onClick={() => {
              setForm({
                firstname: user.fullName?.firstname || '',
                lastname: user.fullName?.lastname || '',
                PhoneNumber: user.PhoneNumber || '',
              });
              setEditing(true);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#e8dec8]/30 text-[#e8dec8] text-xs hover:bg-white/10 transition cursor-pointer"
          >
            <Pencil className="w-3.5 h-3.5" />
            Edit Profile
          </button>
        )}
      </div>

      {editing ? (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="First Name"
              value={form.firstname}
              onChange={(e) => setForm({ ...form, firstname: e.target.value })}
              required
              minLength={3}
              className="rounded-xl bg-[#0b0908] border border-white/15 px-4 py-2.5 text-sm text-[#f5f0e6] focus:outline-none focus:border-[#e8dec8]"
            />
            <input
              type="text"
              placeholder="Last Name"
              value={form.lastname}
              onChange={(e) => setForm({ ...form, lastname: e.target.value })}
              className="rounded-xl bg-[#0b0908] border border-white/15 px-4 py-2.5 text-sm text-[#f5f0e6] focus:outline-none focus:border-[#e8dec8]"
            />
            <input
              type="text"
              placeholder="Phone Number"
              value={form.PhoneNumber}
              onChange={(e) => setForm({ ...form, PhoneNumber: e.target.value })}
              required
              minLength={10}
              className="rounded-xl bg-[#0b0908] border border-white/15 px-4 py-2.5 text-sm text-[#f5f0e6] focus:outline-none focus:border-[#e8dec8]"
            />
            <input
              type="email"
              value={user.email}
              disabled
              className="rounded-xl bg-[#0b0908]/60 border border-white/10 px-4 py-2.5 text-sm text-[#a89f91] cursor-not-allowed"
            />
          </div>

          <div className="flex gap-2 justify-end">
            <button
              type="button"
              onClick={() => setEditing(false)}
              className="inline-flex items-center gap-1 px-4 py-2 rounded-full border border-white/15 text-[#c8bfb0] text-xs hover:bg-white/5 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" /> Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-1 px-5 py-2 rounded-full bg-[#e8dec8] text-[#0b0908] text-xs font-semibold hover:bg-white disabled:opacity-60 cursor-pointer"
            >
              <Check className="w-3.5 h-3.5" /> {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      ) : (
        <div className="grid sm:grid-cols-3 gap-4 text-sm">
          <div className="rounded-xl bg-[#0b0908] border border-white/10 p-4 flex items-center gap-3">
            <User className="w-4 h-4 text-[#e8dec8] shrink-0" />
            <div className="min-w-0">
              <p className="text-[11px] text-[#a89f91]">Full Name</p>
              <p className="text-[#f5f0e6] capitalize truncate">
                {user.fullName?.firstname} {user.fullName?.lastname}
              </p>
            </div>
          </div>

          <div className="rounded-xl bg-[#0b0908] border border-white/10 p-4 flex items-center gap-3">
            <Mail className="w-4 h-4 text-[#e8dec8] shrink-0" />
            <div className="min-w-0">
              <p className="text-[11px] text-[#a89f91]">Email</p>
              <p className="text-[#f5f0e6] truncate">{user.email}</p>
            </div>
          </div>

          <div className="rounded-xl bg-[#0b0908] border border-white/10 p-4 flex items-center gap-3">
            <Phone className="w-4 h-4 text-[#e8dec8] shrink-0" />
            <div className="min-w-0">
              <p className="text-[11px] text-[#a89f91]">Phone Number</p>
              <p className="text-[#f5f0e6]">{user.PhoneNumber || 'Not added'}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfileDetails;
