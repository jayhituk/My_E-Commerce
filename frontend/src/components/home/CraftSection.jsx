


const CraftSection = () => {
  return (
    <section className="w-full bg-[#0b0908] py-20 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Staggered Images */}
          <div className="grid grid-cols-2 gap-4 sm:gap-5 items-start">
            <div className="aspect-[3/4] rounded-2xl overflow-hidden border border-white/10 bg-[#1a1715]">
              <img
                src="https://images.unsplash.com/photo-1759420319818-1a2c8684a584?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
                alt="Handcrafted luxury gift boxes"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-[3/4] rounded-2xl overflow-hidden border border-white/10 bg-[#1a1715] mt-8 sm:mt-12">
              <img
                src="https://images.unsplash.com/photo-1608755728617-aefab37d2edd?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
                alt="Wax-sealed ribbons and notes"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right Copy */}
          <div className="max-w-lg">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#e8772e] mb-3">
              The Craft
            </p>
            <h2 className="font-luxury text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] text-[#f5f0e6] mb-6">
              Velvet, wax seals &amp; gold foil — the details are the gift.
            </h2>
            <p className="text-sm text-[#a89f91] leading-relaxed mb-4">
              Every JK Gift Store piece passes through twelve hands before it
              reaches yours. Leather is engraved, not printed. Ribbons are tied,
              never glued. And every note is handwritten, sealed in wax, and
              tucked beneath the lid.
            </p>
            <p className="text-sm text-[#a89f91] leading-relaxed">
              We believe a gift should feel like it could only ever have been
              made for one person — because it was.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CraftSection;
