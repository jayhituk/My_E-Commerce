const PaymentMethod = ({ paymentMethod, setPaymentMethod }) => {
  return (
    <div className="bg-[#141414] border border-white/10 rounded-2xl p-5">
      <h2 className="font-semibold text-[#f5efe6] text-sm mb-3">
        Payment Method
      </h2>
      <div className="flex flex-col sm:flex-row gap-3">
        <button
          type="button"
          onClick={() => setPaymentMethod('COD')}
          className={`flex-1 py-2.5 px-3 rounded-xl border text-sm font-medium transition ${
            paymentMethod === 'COD'
              ? 'border-[#d96b1f] bg-[#d96b1f]/15 text-[#f5efe6]'
              : 'border-white/10 text-[#b8afa2] hover:bg-white/5'
          }`}
        >
          Cash on Delivery (COD)
        </button>

        <button
          type="button"
          onClick={() => setPaymentMethod('ONLINE')}
          className={`flex-1 py-2.5 px-3 rounded-xl border text-sm font-medium transition ${
            paymentMethod === 'ONLINE'
              ? 'border-[#d96b1f] bg-[#d96b1f]/15 text-[#f5efe6]'
              : 'border-white/10 text-[#b8afa2] hover:bg-white/5'
          }`}
        >
          Online (Razorpay — soon)
        </button>
      </div>
    </div>
  );
};

export default PaymentMethod;
