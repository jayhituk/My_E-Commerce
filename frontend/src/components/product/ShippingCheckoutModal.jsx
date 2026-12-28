const ShippingCheckoutModal = ({
  isOpen,
  onClose,
  shippingAddress,
  setShippingAddress,
  totalAmount,
  paying,
  onSubmit,
}) => {
  if (!isOpen) return null;

  const handleChange = (field) => (e) => {
    setShippingAddress((prev) => ({
      ...prev,
      [field]: e.target.value,
    }));
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
      <form
        onSubmit={onSubmit}
        className="w-full max-w-md bg-[#1b1719] border border-white/15 rounded-2xl p-6 space-y-4"
      >
        <div className="flex items-center justify-between">
          <h3 className="font-luxury text-xl text-[#e8dec8]">
            Shipping Details
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="text-[#a89f91] hover:text-white text-lg"
          >
            ×
          </button>
        </div>

        <div className="space-y-3 text-sm">
          <input
            type="text"
            placeholder="Recipient Name"
            value={shippingAddress.recipientName}
            onChange={handleChange("recipientName")}
            required
            className="w-full bg-[#151214] border border-white/15 rounded-lg px-3 py-2 text-[#f5f0e6] outline-none focus:border-[#e8dec8]"
          />
          <input
            type="tel"
            placeholder="Recipient Phone"
            value={shippingAddress.recipientPhone}
            onChange={handleChange("recipientPhone")}
            required
            className="w-full bg-[#151214] border border-white/15 rounded-lg px-3 py-2 text-[#f5f0e6] outline-none focus:border-[#e8dec8]"
          />
          <input
            type="text"
            placeholder="Street / House No / Area"
            value={shippingAddress.street}
            onChange={handleChange("street")}
            required
            className="w-full bg-[#151214] border border-white/15 rounded-lg px-3 py-2 text-[#f5f0e6] outline-none focus:border-[#e8dec8]"
          />
          <div className="grid grid-cols-2 gap-3">
            <input
              type="text"
              placeholder="City"
              value={shippingAddress.city}
              onChange={handleChange("city")}
              required
              className="w-full bg-[#151214] border border-white/15 rounded-lg px-3 py-2 text-[#f5f0e6] outline-none focus:border-[#e8dec8]"
            />
            <input
              type="text"
              placeholder="State"
              value={shippingAddress.state}
              onChange={handleChange("state")}
              required
              className="w-full bg-[#151214] border border-white/15 rounded-lg px-3 py-2 text-[#f5f0e6] outline-none focus:border-[#e8dec8]"
            />
          </div>
          <input
            type="text"
            placeholder="Pincode"
            value={shippingAddress.pincode}
            onChange={handleChange("pincode")}
            required
            className="w-full bg-[#151214] border border-white/15 rounded-lg px-3 py-2 text-[#f5f0e6] outline-none focus:border-[#e8dec8]"
          />
        </div>

        <button
          type="submit"
          disabled={paying}
          className="w-full py-2.5 rounded-full bg-[#e8dec8] text-[#0b0908] text-sm font-semibold hover:bg-white transition disabled:opacity-60"
        >
          {paying ? "Opening Razorpay..." : `Pay ₹${totalAmount} Now`}
        </button>
      </form>
    </div>
  );
};

export default ShippingCheckoutModal;
