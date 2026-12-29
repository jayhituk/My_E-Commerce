const RECIPIENTS_LIST = [
  'Him',
  'Her',
  'Kids',
  'Friends',
  'Parents',
  'Partner',
  'Colleagues',
];

const ProductOptionsFields = ({ form, setForm }) => {
  const selectedRecipients = Array.isArray(form.recipients)
    ? form.recipients
    : String(form.recipients || '')
        .split(',')
        .map((r) => r.trim())
        .filter(Boolean);

  const toggleRecipient = (rec) => {
    const updated = selectedRecipients.includes(rec)
      ? selectedRecipients.filter((r) => r !== rec)
      : [...selectedRecipients, rec];

    setForm({
      ...form,
      recipients: Array.isArray(form.recipients) ? updated : updated.join(', '),
    });
  };

  return (
    <div className="space-y-4">
      <div>
        <p className="text-xs font-medium text-[#b8afa2] mb-1.5">Recipients</p>
        <div className="flex flex-wrap gap-2">
          {RECIPIENTS_LIST.map((rec) => {
            const isSelected = selectedRecipients.includes(rec);
            return (
              <button
                key={rec}
                type="button"
                onClick={() => toggleRecipient(rec)}
                className={`px-3 py-1 rounded-full text-xs border transition cursor-pointer ${
                  isSelected
                    ? 'bg-rose-600 text-white border-rose-600'
                    : 'bg-[#161210] text-[#c8bfb0] border-white/15 hover:border-[#e8dec8]/40'
                }`}
              >
                {rec}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 pt-1">
        <label className="flex items-center gap-2 text-sm text-blue-200 cursor-pointer">
          <input
            type="checkbox"
            checked={form.isCustomizable}
            onChange={(e) =>
              setForm({ ...form, isCustomizable: e.target.checked })
            }
          />
          Customizable Gift
        </label>
        <input
          type="number"
          min="0"
          placeholder="Custom Extra Charge (₹)"
          value={form.extraCharge}
          onChange={(e) => setForm({ ...form, extraCharge: e.target.value })}
          className="px-3 py-1.5 bg-[#161210] border border-white/15 rounded-lg text-sm text-[#f5f0e6] focus:outline-none focus:border-[#e8dec8]/50"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <label className="flex items-center gap-2 text-sm text-blue-200 cursor-pointer">
          <input
            type="checkbox"
            checked={form.giftWrapAvailable}
            onChange={(e) =>
              setForm({ ...form, giftWrapAvailable: e.target.checked })
            }
          />
          Gift Wrap Available
        </label>
        <input
          type="number"
          min="0"
          placeholder="Gift Wrap Charge (₹)"
          value={form.giftWrapCharge}
          onChange={(e) => setForm({ ...form, giftWrapCharge: e.target.value })}
          className="px-3 py-1.5 bg-[#161210] border border-white/15 rounded-lg text-sm text-[#f5f0e6] focus:outline-none focus:border-[#e8dec8]/50"
        />
      </div>
    </div>
  );
};

export default ProductOptionsFields;
