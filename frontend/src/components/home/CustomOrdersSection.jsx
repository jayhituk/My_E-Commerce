import { Sparkles, MessageCircle } from "lucide-react";

const CustomOrdersSection = () => {
  const phone = (import.meta.env.VITE_STORE_PHONE || "").replace(/\D/g, "");
  const whatsappUrl = phone
    ? `https://wa.me/${phone}?text=${encodeURIComponent(
        "Hi JK Gift Store, I'd like to enquire about a custom / bulk order."
      )}`
    : "#";

  return (
    <section
      id="custom-orders"
      className="w-full bg-[#0b0908] text-[#f5f0e6] py-10 border-t border-white/5 scroll-mt-20"
    >
      <div className="max-w-5xl mx-auto px-6 sm:px-10">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#e8772e] mb-2">
            Bespoke Atelier
          </p>
          <h2 className="font-luxury text-3xl sm:text-4xl text-[#f5f0e6] mb-3">
            Want something custom?
          </h2>
          <p className="text-xs sm:text-sm text-[#a89f91] max-w-md mx-auto">
            Our team can curate personalized hampers or bulk corporate gifts for
            you.
          </p>
        </div>

        {/* Two Dark Luxury Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Card 1 */}
          <div className="rounded-2xl bg-[#13110f] border border-white/10 p-8 flex flex-col justify-between hover:border-[#f07b29]/40 transition">
            <div>
              <h3 className="font-luxury text-2xl text-[#f5f0e6] mb-3">
                Personalize for me
              </h3>
              <p className="text-xs sm:text-sm text-[#a89f91] leading-relaxed mb-7">
                Send us the name, photo, and occasion note. We will customize
                any gift from our catalog and share a preview before dispatch.
              </p>
            </div>

            <div>
              <a
                href="#collection"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#f07b29] hover:bg-[#dc6a1b] text-white text-xs sm:text-sm font-medium shadow-[0_6px_20px_rgba(240,123,41,0.28)] transition"
              >
                <Sparkles className="w-4 h-4" />
                Browse gifts
              </a>
            </div>
          </div>

          {/* Card 2 */}
          <div className="rounded-2xl bg-[#13110f] border border-white/10 p-8 flex flex-col justify-between hover:border-[#f07b29]/40 transition">
            <div>
              <h3 className="font-luxury text-2xl text-[#f5f0e6] mb-3">
                Bulk / Corporate gifting
              </h3>
              <p className="text-xs sm:text-sm text-[#a89f91] leading-relaxed mb-7">
                Planning a wedding, event, or team celebration? Get custom
                branding, curated boxes, and special volume pricing.
              </p>
            </div>

            <div>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-[#e8dec8]/25 hover:border-[#f07b29]/60 hover:bg-white/5 text-[#f5f0e6] text-xs sm:text-sm font-medium transition"
              >
                <MessageCircle className="w-4 h-4 text-[#f07b29]" />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CustomOrdersSection;
