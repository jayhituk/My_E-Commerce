const CollectionMarquee = ({ cards, onSelect }) => {
  if (!cards || cards.length === 0) return null;

  return (
    <div className="relative mb-10 overflow-hidden py-2">
      {/* Left & Right Smooth Dark Fade */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-20 bg-gradient-to-r from-[#0b0908] to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-20 bg-gradient-to-l from-[#0b0908] to-transparent z-10" />

      <div className="animate-collection-marquee gap-5">
        {cards.map((card, idx) => (
          <button
            key={`${card.id}-${idx}`}
            type="button"
            onClick={() => onSelect(card.title)}
            className="group relative w-48 sm:w-56 shrink-0 text-left cursor-pointer focus:outline-none"
          >
            {/* Layered Stacked Card Effect */}
            <div className="relative">
              <div className="absolute -top-1.5 left-2 right-2 h-full rounded-xl bg-[#f07b29]/15 border border-white/10 transition-transform duration-300 group-hover:-translate-y-1" />
              <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#161311] border border-white/15 group-hover:border-[#f07b29]/60 transition duration-300">
                {card.coverImg ? (
                  <img
                    src={card.coverImg}
                    alt={card.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-xs text-[#a89f91] font-luxury">
                    {card.title}
                  </div>
                )}
              </div>
            </div>

            <p className="mt-2.5 text-xs sm:text-sm font-medium text-[#e8dec8] group-hover:text-[#f07b29] capitalize truncate transition">
              {card.title}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
};

export default CollectionMarquee;
