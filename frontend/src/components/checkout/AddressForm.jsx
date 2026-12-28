const emptyAddress = {
  label: 'Home',
  recipientName: '',
  recipientPhone: '',
  street: '',
  city: '',
  state: '',
  pincode: '',
};

const AddressForm = ({ newAddress, setNewAddress, onSubmit }) => {
  return (
    <form
      onSubmit={onSubmit}
      className="grid grid-cols-2 gap-3 pt-4 border-t border-white/10"
    >
      <select
        value={newAddress.label}
        onChange={(e) => setNewAddress({ ...newAddress, label: e.target.value })}
        className="col-span-2 sm:col-span-1 px-3 py-2 border border-white/15 rounded-lg text-sm bg-[#0d0d0d] text-[#f5efe6] focus:outline-none focus:border-[#d96b1f]"
      >
        {['Home', 'Work', 'Friend', 'Partner', 'Parents', 'Other'].map((lbl) => (
          <option key={lbl} value={lbl}>
            {lbl}
          </option>
        ))}
      </select>

      <input
        required
        placeholder="Recipient Name"
        value={newAddress.recipientName}
        onChange={(e) =>
          setNewAddress({ ...newAddress, recipientName: e.target.value })
        }
        className="col-span-2 sm:col-span-1 px-3 py-2 border border-white/15 rounded-lg text-sm bg-[#0d0d0d] text-[#f5efe6] placeholder:text-[#7c7469] focus:outline-none focus:border-[#d96b1f]"
      />

      <input
        required
        placeholder="Phone Number"
        value={newAddress.recipientPhone}
        onChange={(e) =>
          setNewAddress({ ...newAddress, recipientPhone: e.target.value })
        }
        className="col-span-2 sm:col-span-1 px-3 py-2 border border-white/15 rounded-lg text-sm bg-[#0d0d0d] text-[#f5efe6] placeholder:text-[#7c7469] focus:outline-none focus:border-[#d96b1f]"
      />

      <input
        required
        placeholder="Pincode"
        value={newAddress.pincode}
        onChange={(e) => setNewAddress({ ...newAddress, pincode: e.target.value })}
        className="col-span-2 sm:col-span-1 px-3 py-2 border border-white/15 rounded-lg text-sm bg-[#0d0d0d] text-[#f5efe6] placeholder:text-[#7c7469] focus:outline-none focus:border-[#d96b1f]"
      />

      <input
        required
        placeholder="Street / House No / Area"
        value={newAddress.street}
        onChange={(e) => setNewAddress({ ...newAddress, street: e.target.value })}
        className="col-span-2 px-3 py-2 border border-white/15 rounded-lg text-sm bg-[#0d0d0d] text-[#f5efe6] placeholder:text-[#7c7469] focus:outline-none focus:border-[#d96b1f]"
      />

      <input
        required
        placeholder="City"
        value={newAddress.city}
        onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
        className="px-3 py-2 border border-white/15 rounded-lg text-sm bg-[#0d0d0d] text-[#f5efe6] placeholder:text-[#7c7469] focus:outline-none focus:border-[#d96b1f]"
      />

      <input
        required
        placeholder="State"
        value={newAddress.state}
        onChange={(e) => setNewAddress({ ...newAddress, state: e.target.value })}
        className="px-3 py-2 border border-white/15 rounded-lg text-sm bg-[#0d0d0d] text-[#f5efe6] placeholder:text-[#7c7469] focus:outline-none focus:border-[#d96b1f]"
      />

      <button
        type="submit"
        className="col-span-2 bg-[#f5efe6] text-[#0d0d0d] py-2.5 rounded-lg text-sm font-medium hover:bg-[#e7ded1] transition"
      >
        Save Address
      </button>
    </form>
  );
};

export { emptyAddress };
export default AddressForm;
