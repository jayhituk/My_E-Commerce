import { MapPin, Plus } from 'lucide-react';
import AddressForm from './AddressForm';

const AddressSection = ({
  addresses,
  selectedAddressId,
  setSelectedAddressId,
  showNewForm,
  setShowNewForm,
  newAddress,
  setNewAddress,
  onSaveAddress,
}) => {
  return (
    <div className="bg-[#141414] border border-white/10 rounded-2xl p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-semibold text-[#f5efe6] text-sm flex items-center gap-1.5">
          <MapPin className="w-4 h-4 text-[#d96b1f]" />
          Delivery Address
        </h2>
        <button
          type="button"
          onClick={() => setShowNewForm((s) => !s)}
          className="text-xs font-medium text-[#d96b1f] inline-flex items-center gap-1 hover:underline"
        >
          <Plus className="w-3.5 h-3.5" />
          {showNewForm ? 'Cancel' : 'Add New'}
        </button>
      </div>

      {addresses.length > 0 && (
        <div className="space-y-2.5 mb-4">
          {addresses.map((addr) => (
            <label
              key={addr._id}
              className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition ${
                selectedAddressId === addr._id
                  ? 'border-[#d96b1f] bg-[#d96b1f]/10'
                  : 'border-white/10 hover:bg-white/5'
              }`}
            >
              <input
                type="radio"
                name="address"
                checked={selectedAddressId === addr._id}
                onChange={() => setSelectedAddressId(addr._id)}
                className="mt-1 accent-[#d96b1f]"
              />
              <div className="text-xs text-[#d6cec2] leading-relaxed">
                <p className="font-semibold text-[#f5efe6]">
                  {addr.recipientName}{' '}
                  <span className="font-normal text-[#9e9589]">({addr.label})</span>
                </p>
                <p>
                  {addr.street}, {addr.city}, {addr.state} - {addr.pincode}
                </p>
                <p>Phone: {addr.recipientPhone}</p>
              </div>
            </label>
          ))}
        </div>
      )}

      {showNewForm && (
        <AddressForm
          newAddress={newAddress}
          setNewAddress={setNewAddress}
          onSubmit={onSaveAddress}
        />
      )}
    </div>
  );
};

export default AddressSection;
