import { Link } from 'react-router-dom';
import image from '../../assets/Walpaper.jpg';

const SPARKLES = [
  'top-[22%] left-[8%] w-1.5 h-1.5 opacity-80',
  'top-[52%] left-[2%] w-1.5 h-1.5 opacity-70',
  'bottom-[16%] left-[26%] w-1.5 h-1.5 opacity-80',
  'top-[16%] left-[36%] w-1 h-1 opacity-60',
];

const HeroSection = ({ featuredProduct }) => {
  return (
    <section className="relative w-full min-h-[88vh] flex items-center overflow-hidden bg-[#000000] text-[#f5f0e6]">
      {/* Background Image Container (Mobile: full background | Desktop: right-side crisp fade) */}
      <div className="pointer-events-none absolute inset-0 sm:left-auto sm:right-0 sm:w-[60%] lg:w-[56%] z-0">
        <div className="relative w-full h-full">
          <img
            src={image}
            alt="JK Gift Store"
            loading="eager"
            decoding="sync"
            className="w-full h-full object-cover object-center contrast-[1.03] saturate-[1.05]"
          />

          {/* Mobile Dark Overlay (taaki background image par text saaf dikhe) */}
          <div className="sm:hidden absolute inset-0 bg-gradient-to-b from-[#000000]/80 via-[#000000]/65 to-[#000000]/85" />

          {/* Desktop: Left edge seamless fade into pure black */}
          <div className="hidden sm:block absolute inset-y-0 left-0 w-40 bg-gradient-to-r from-[#000000] via-[#000000]/75 to-transparent" />

          {/* Top black fade */}
          <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#000000] via-[#000000]/45 to-transparent" />

          {/* Bottom black fade */}
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#000000] via-[#000000]/65 to-transparent" />
        </div>
      </div>

      {/* Subtle Floating Diamond Sparkles */}
      {SPARKLES.map((cls, i) => (
        <span
          key={i}
          className={`absolute rotate-45 bg-[#efe9dc] shadow-[0_0_8px_rgba(239,233,220,0.9)] pointer-events-none z-10 ${cls}`}
        />
      ))}

      {/* Left Content Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 pt-28 pb-20">
        <div className="max-w-md lg:max-w-lg">
          {/* Headline */}
          <h1 className="font-luxury text-4xl sm:text-5xl lg:text-[3.7rem] leading-[1.06] font-medium tracking-[-0.01em] text-[#f5f0e6]">
            Gifts that your
            <br />
            loved ones
            <br />
            remember
          </h1>

          {/* Diamond + Hairline Divider */}
          <div className="flex items-center gap-2 my-6">
            <span className="w-1.5 h-1.5 rotate-45 border border-[#b6aa96] inline-block" />
            <span className="h-px w-16 bg-[#b6aa96]/60" />
          </div>

          {/* Italic Subheadline */}
          <p className="font-luxury italic text-lg sm:text-xl text-[#e8dec8] mb-3">
            Let&apos;s Gift Something Truly Unforgettable.
          </p>

          {/* Description */}
          <p className="text-xs sm:text-sm text-[#c8bfb0] leading-relaxed max-w-sm mb-8">
            Every celebration deserves a thoughtful keepsake. Explore curated,
            personalized gifts with luxury wrapping and complimentary greeting cards.
          </p>

          {/* CTA Row */}
          <div className="flex flex-wrap items-center gap-6 mb-5">
            <a
              href="#collection"
              className="px-6 py-2.5 rounded-sm bg-[#efe9dc] text-[#0b0908] text-xs sm:text-sm font-medium hover:bg-white transition"
            >
              Choose a gift
            </a>
            <a
              href="#collection"
              className="text-xs sm:text-sm text-[#e8dec8] underline underline-offset-4 decoration-[#b6aa96]/70 hover:text-white transition"
            >
              Search more gifts
            </a>
          </div>

          {/* Pricing Line */}
          <p className="text-xs text-[#e8dec8]/90 mb-3">
            Curated gifts starting at ₹299 · Free greeting card
          </p>

          {/* Italic Micro-note */}
          <p className="font-luxury italic text-xs text-[#a89f91]">
            {featuredProduct ? (
              <>
                Explore{' '}
                <Link
                  to={`/product/${featuredProduct._id}`}
                  className="text-[#e8dec8] underline underline-offset-2 hover:text-white"
                >
                  {featuredProduct.name}
                </Link>{' '}
                — handcrafted for your special moments.
              </>
            ) : (
              'Personalize any gift with names, photos, and a custom note.'
            )}
          </p>
        </div>
      </div>
    </section>

  );
};

export default HeroSection;
