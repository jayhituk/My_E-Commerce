const EditorialIntro = () => {
  return (
    <section className="w-full bg-[#0b0908] text-[#f5f0e6] py-20 border-t border-white/5">
      <div className="max-w-3xl mx-auto px-6 sm:px-10 text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#e8772e] mb-3">
          The JK Promise
        </p>

        <h2 className="font-luxury text-3xl sm:text-4xl lg:text-[2.6rem] font-normal leading-[1.15] text-[#f5f0e6] mb-6">
          Start the celebrations with a thoughtful luxury gift.
        </h2>

        <div className="flex items-center justify-center gap-2 mb-6">
          <span className="h-px w-10 bg-[#f07b29]/40" />
          <span className="w-1.5 h-1.5 rotate-45 bg-[#f07b29]" />
          <span className="h-px w-10 bg-[#f07b29]/40" />
        </div>

        <p className="text-sm sm:text-[15px] text-[#a89f91] leading-relaxed max-w-2xl mx-auto">
          Whether it is a birthday, anniversary, wedding, or festive celebration,
          JK Gift Store brings together timeless aesthetics and effortless
          personalization. Every gift is checked for quality, wrapped with care,
          and paired with a complimentary greeting card.
        </p>
      </div>
    </section>
  );
};

export default EditorialIntro;
