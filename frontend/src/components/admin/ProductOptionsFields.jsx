const ProductOptionsFields = ({ form, setForm }) => {
  return (
    <div className="space-y-4">
      <input
        type="text"
        placeholder="Recipients (comma separated: Partner, Friend, Parents)"
        value={form.recipients}
        onChange={(e) => setForm({ ...form, recipients: e.target.value })}
        className="w-full px-3 py-2 bg-[#161210] border border-white/15 rounded-lg text-sm text-[#f5f0e6] focus:outline-none focus:border-[#e8dec8]/50"
      />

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
