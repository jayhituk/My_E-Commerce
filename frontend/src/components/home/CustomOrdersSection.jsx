const CustomOrdersSection = () => {
  return (
    <section id="custom" className="max-w-5xl mx-auto px-6 py-24 text-center">
      <h2 className="font-luxury text-3xl sm:text-4xl mb-3">
        Want something custom?
      </h2>
      <p className="text-xs text-[#a89f91] mb-12">
        Our team can curate personalized hampers or bulk corporate gifts for you.
      </p>

      <div className="grid md:grid-cols-2 gap-6 text-left">
        <div className="rounded-xl bg-[#161210] border border-white/10 p-7">
          <h3 className="font-luxury text-2xl text-[#e8dec8] mb-2">
            Personalize for me
          </h3>
          <p className="text-xs text-[#a89f91] mb-5 leading-relaxed">
            Send us the name, photo, and occasion note. We will customize any gift
            from our catalog and share a preview before dispatch.
          </p>
          <a
            href="#collection"
            className="inline-block px-5 py-2.5 rounded-md bg-[#e8dec8] text-[#0b0908] text-xs font-semibold hover:bg-white transition"
          >
            Browse gifts
          </a>
        </div>

        <div className="rounded-xl bg-[#161210] border border-white/10 p-7">
          <h3 className="font-luxury text-2xl text-[#e8dec8] mb-2">
            Bulk / Corporate gifting
          </h3>
          <p className="text-xs text-[#a89f91] mb-5 leading-relaxed">
            Planning a wedding, event, or team celebration? Get custom branding,
            curated boxes, and special volume pricing.
          </p>
          <a
            href={`https://wa.me/${import.meta.env.VITE_STORE_PHONE}`}
            target="_blank"
            rel="noreferrer"
            className="inline-block px-5 py-2.5 rounded-md bg-[#e8dec8] text-[#0b0908] text-xs font-semibold hover:bg-white transition"
          >
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
};

export default CustomOrdersSection;
