import { useState } from 'react';
import { Plus } from 'lucide-react';
import AddressCard from './AddressCard';
import AddressForm from './AddressForm';

const EMPTY_FORM = {
  label: 'Home',
  recipientName: '',
  recipientPhone: '',
  street: '',
  landmark: '',
  city: '',
  state: '',
  pincode: '',
  isDefault: false,
};

const ProfileAddresses = ({
  addresses = [],
  onAdd,
  onUpdate,
  onDelete,
  saving,
}) => {
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [initialData, setInitialData] = useState(EMPTY_FORM);

  const openAdd = () => {
    setEditingId(null);
    setInitialData(EMPTY_FORM);
    setShowForm(true);
  };

  const openEdit = (addr) => {
    setEditingId(addr._id);
    setInitialData({
      label: addr.label || 'Home',
      recipientName: addr.recipientName || '',
      recipientPhone: addr.recipientPhone || '',
      street: addr.street || '',
      landmark: addr.landmark || '',
      city: addr.city || '',
      state: addr.state || '',
      pincode: addr.pincode || '',
      isDefault: Boolean(addr.isDefault),
    });
    setShowForm(true);
  };

  const handleSubmit = async (formData) => {
    const ok = editingId
      ? await onUpdate(editingId, formData)
      : await onAdd(formData);
    if (ok) {
      setShowForm(false);
      setEditingId(null);
    }
  };

  return (
    <div className="rounded-2xl bg-[#161210] border border-white/10 p-6 space-y-4">
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-luxury text-xl text-[#e8dec8]">Saved Addresses</h2>
        <button
          onClick={openAdd}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#e8dec8] text-[#0b0908] text-xs font-semibold hover:bg-white transition cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" /> Add Address
        </button>
      </div>

      {showForm && (
        <AddressForm
          key={editingId || 'new'}
          initialData={initialData}
          isEditing={Boolean(editingId)}
          onSubmit={handleSubmit}
          onCancel={() => setShowForm(false)}
          saving={saving}
        />
      )}

      {addresses.length === 0 ? (
        <p className="text-xs text-[#a89f91] py-4 text-center">
          No Address Saved
        </p>
      ) : (
        <div className="grid sm:grid-cols-2 gap-4">
          {addresses.map((addr) => (
            <AddressCard
              key={addr._id}
              addr={addr}
              onEdit={openEdit}
              onSetDefault={(id) => onUpdate(id, { isDefault: true })}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ProfileAddresses;
