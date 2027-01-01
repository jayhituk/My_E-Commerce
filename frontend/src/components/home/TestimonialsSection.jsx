import { Star } from 'lucide-react';

const REVIEWS = [
  {
    quote:
      '“The engraved keepsake box brought my mother to tears. The wax-sealed note was the detail nobody expected.”',
    author: 'ANANYA R.',
  },
  {
    quote:
      '“Ordered 25 corporate hampers for Diwali — flawless finishing, on-time dispatch, and the team kept me updated throughout.”',
    author: 'ROHIT M.',
  },
  {
    quote:
      '“Our anniversary hamper felt like it was made by someone who knew us. Premium, personal, perfect.”',
    author: 'SNEHA & VIKRAM',
  },
];

const TestimonialsSection = () => {
  return (
    <section className="w-full bg-[#0b0908] py-20 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="text-center mb-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#e8772e] mb-2">
            Kind Words
          </p>
          <h2 className="font-luxury text-3xl sm:text-4xl text-[#f5f0e6]">
            Loved by gifters across India
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {REVIEWS.map((review, idx) => (
            <div
              key={idx}
              className="rounded-2xl bg-[#13110f] border border-white/10 p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-[#f07b29] text-[#f07b29]"
                    />
                  ))}
                </div>
                <p className="text-sm text-[#e5ddd0] leading-relaxed mb-6">
                  {review.quote}
                </p>
              </div>
              <p className="text-[11px] tracking-[0.14em] uppercase text-[#8e857a]">
                — {review.author}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
