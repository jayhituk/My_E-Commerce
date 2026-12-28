import { useState } from 'react';
import { Loader2, Lock } from 'lucide-react';

const AddressForm = ({ initialData, isEditing, onSubmit, onCancel, saving }) => {
  const [form, setForm] = useState(initialData);
  const [pinLoading, setPinLoading] = useState(false);
  const [pinError, setPinError] = useState('');
  const [isAutoFilled, setIsAutoFilled] = useState(
    Boolean(
      isEditing &&
        initialData.pincode?.length === 6 &&
        initialData.city &&
        initialData.state
    )
  );

  const handlePincodeChange = async (e) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 6);
    setForm((prev) => ({ ...prev, pincode: value }));
    setPinError('');

    if (value.length < 6) {
      setIsAutoFilled(false);
      return;
    }

    setPinLoading(true);
    try {
      const res = await fetch(`https://api.postalpincode.in/pincode/${value}`);
      const data = await res.json();
      const result = data?.[0];

      if (result?.Status === 'Success' && result?.PostOffice?.length > 0) {
        const office = result.PostOffice[0];
        setForm((prev) => ({
          ...prev,
          city: office.District || office.Name || '',
          state: office.State || '',
        }));
        setIsAutoFilled(true);
      } else {
        setIsAutoFilled(false);
        setPinError('Invalid pincode! City/State manually enter karein.');
      }
    } catch {
      setIsAutoFilled(false);
      setPinError('Location fetch nahi ho paya. Manually enter karein.');
    } finally {
      setPinLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl bg-[#0b0908] border border-[#e8dec8]/25 p-4 space-y-3"
    >
      <div className="flex gap-2">
        {['Home', 'Work', 'Other'].map((lbl) => (
          <button
            type="button"
            key={lbl}
            onClick={() => setForm({ ...form, label: lbl })}
            className={`px-3 py-1 rounded-full text-xs border cursor-pointer ${
              form.label === lbl
                ? 'bg-[#e8dec8] text-[#0b0908] border-[#e8dec8] font-semibold'
                : 'border-white/15 text-[#c8bfb0]'
            }`}
          >
            {lbl}
          </button>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 gap-3">
        <input
          type="text"
          placeholder="Recipient Name"
          value={form.recipientName}
          onChange={(e) => setForm({ ...form, recipientName: e.target.value })}
          required
          className="rounded-lg bg-[#161210] border border-white/15 px-3 py-2 text-xs text-[#f5f0e6]"
        />
        <input
          type="text"
          placeholder="Phone Number"
          value={form.recipientPhone}
          onChange={(e) => setForm({ ...form, recipientPhone: e.target.value })}
          required
          className="rounded-lg bg-[#161210] border border-white/15 px-3 py-2 text-xs text-[#f5f0e6]"
        />
        <input
          type="text"
          placeholder="Street / House No. / Building"
          value={form.street}
          onChange={(e) => setForm({ ...form, street: e.target.value })}
          required
          className="sm:col-span-2 rounded-lg bg-[#161210] border border-white/15 px-3 py-2 text-xs text-[#f5f0e6]"
        />
        <input
          type="text"
          placeholder="Landmark (Optional - e.g. Near Railway Station)"
          value={form.landmark}
          onChange={(e) => setForm({ ...form, landmark: e.target.value })}
          className="sm:col-span-2 rounded-lg bg-[#161210] border border-white/15 px-3 py-2 text-xs text-[#f5f0e6]"
        />

        <div className="relative">
          <input
            type="text"
            inputMode="numeric"
            maxLength={6}
            placeholder="Pincode (6 digits)"
            value={form.pincode}
            onChange={handlePincodeChange}
            required
            className="w-full rounded-lg bg-[#161210] border border-white/15 px-3 py-2 pr-8 text-xs text-[#f5f0e6]"
          />
          {pinLoading && (
            <Loader2 className="w-3.5 h-3.5 text-[#e8dec8] animate-spin absolute right-2.5 top-2.5" />
          )}
          {pinError && (
            <p className="text-[10px] text-rose-400 mt-1">{pinError}</p>
          )}
        </div>

        <label className="flex items-center gap-2 text-xs text-[#c8bfb0]">
          <input
            type="checkbox"
            checked={form.isDefault}
            onChange={(e) => setForm({ ...form, isDefault: e.target.checked })}
          />
          Set as default address
        </label>

        <div className="relative">
          <input
            type="text"
            placeholder="City"
            value={form.city}
            onChange={(e) => {
              if (!isAutoFilled) setForm({ ...form, city: e.target.value });
            }}
            readOnly={isAutoFilled}
            required
            className={`w-full rounded-lg border px-3 py-2 pr-8 text-xs ${
              isAutoFilled
                ? 'bg-[#161210]/50 border-white/10 text-[#a89f91] cursor-not-allowed'
                : 'bg-[#161210] border-white/15 text-[#f5f0e6]'
            }`}
          />
          {isAutoFilled && (
            <Lock className="w-3 h-3 text-[#a89f91] absolute right-2.5 top-2.5" />
          )}
        </div>

        <div className="relative">
          <input
            type="text"
            placeholder="State"
            value={form.state}
            onChange={(e) => {
              if (!isAutoFilled) setForm({ ...form, state: e.target.value });
            }}
            readOnly={isAutoFilled}
            className={`w-full rounded-lg border px-3 py-2 pr-8 text-xs ${
              isAutoFilled
                ? 'bg-[#161210]/50 border-white/10 text-[#a89f91] cursor-not-allowed'
                : 'bg-[#161210] border-white/15 text-[#f5f0e6]'
            }`}
          />
          {isAutoFilled && (
            <Lock className="w-3 h-3 text-[#a89f91] absolute right-2.5 top-2.5" />
          )}
        </div>
      </div>

      <div className="flex justify-end gap-2">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-1.5 rounded-full border border-white/15 text-xs text-[#c8bfb0] cursor-pointer"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={saving}
          className="px-5 py-1.5 rounded-full bg-[#e8dec8] text-[#0b0908] text-xs font-semibold cursor-pointer"
        >
          {saving ? 'Saving...' : isEditing ? 'Update Address' : 'Save Address'}
        </button>
      </div>
    </form>
  );
};

export default AddressForm;
