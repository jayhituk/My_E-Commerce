const WhatsAppButton = ({ phone = import.meta.env.VITE_STORE_PHONE }) => {
  return (
    <a
      href={`https://wa.me/${phone}`}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2 bg-[#25D366] text-white px-4 py-2.5 rounded-full text-xs font-semibold shadow-lg hover:bg-[#1ebe5d] transition"
    >
      <span>Chat with us</span>
    </a>
  );
};

export default WhatsAppButton;
