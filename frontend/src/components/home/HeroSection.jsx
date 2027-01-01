import { Link } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import image from '../../assets/Walpaper.jpg';

const HeroSection = ({ featuredProduct }) => {
  return (
    <section
      className="relative w-full overflow-hidden text-[#f5f0e6] pt-28 pb-20 lg:pt-32 lg:pb-24"
      style={{
        background:
          'radial-gradient(circle at 18% 45%, rgba(240, 123, 41, 0.10), transparent 45%), #0b0908',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="max-w-xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#e8772e] mb-4">
              Handcrafted in India · Since 2019
            </p>

            <h1 className="font-luxury text-4xl sm:text-5xl lg:text-[3.75rem] leading-[1.08] font-normal text-[#f5f0e6] mb-6">
              Gifts that carry
              <br />
              your name on them.
            </h1>

            <p className="text-sm sm:text-[15px] text-[#a89f91] leading-relaxed max-w-md mb-8">
              Personalized luxury gifting — engraved keepsakes, bespoke hampers
              and hand-finished details, sealed with wax and delivered across
              India.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 mb-9">
              <a
                href="#collection"
                className="px-6 py-3 rounded-full bg-[#f07b29] hover:bg-[#dc6a1b] text-white text-xs sm:text-sm font-medium shadow-[0_8px_24px_rgba(240,123,41,0.28)] transition"
              >
                Explore Curated Boxes
              </a>

              <a
                href="#custom-orders"
                className="px-6 py-3 rounded-full border border-[#e8dec8]/25 hover:border-[#e8dec8]/50 hover:bg-white/5 text-[#f5f0e6] text-xs sm:text-sm font-medium transition"
              >
                Design a Custom Order
              </a>
            </div>

            {/* Bottom Trust Points */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] text-[#9b9286]">
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#e8772e]" />
                Handcrafted in India
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#e8772e]" />
                Real gold-foil finishing
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#e8772e]" />
                100% personalization preview
              </span>
            </div>

            {featuredProduct && (
              <p className="mt-5 font-luxury italic text-xs text-[#a89f91]">
                Featured:{' '}
                <Link
                  to={`/product/${featuredProduct._id}`}
                  className="text-[#e8dec8] underline underline-offset-2 hover:text-white"
                >
                  {featuredProduct.name}
                </Link>
              </p>
            )}
          </div>

          {/* Right Framed Image */}
          <div className="relative">
            <div className="rounded-2xl border border-white/10 bg-[#141210] p-2.5 shadow-2xl">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-xl">
                <img
                  src="https://images.unsplash.com/photo-1592903297149-37fb25202dfa?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
                  alt="JK Gift Store"
                  loading="eager"
                  decoding="sync"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>

            {/* Floating Shipping Badge */}
            <div className="absolute -bottom-4 left-4 sm:-left-4 bg-[#141210]/95 backdrop-blur-md border border-white/15 rounded-xl px-4 py-3 shadow-xl">
              <p className="font-luxury text-base text-[#f5f0e6] leading-none">
                ₹999+
              </p>
              <p className="text-[11px] text-[#a89f91] mt-1">
                FREE luxury shipping
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
