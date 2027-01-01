import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';

const FAQS = [
  {
    q: 'How does personalization work?',
    a: 'Every personalizable product has a live preview field — enter names, dates or a short message at checkout and our artisans hand-finish it before dispatch. You approve the exact engraving text in your cart.',
  },
  {
    q: 'What is the delivery charge?',
    a: 'Orders above ₹999 qualify for free luxury shipping across India. For orders below ₹999, a flat ₹49 shipping fee applies.',
  },
  {
    q: 'Can I order a fully custom hamper?',
    a: 'Yes! Share your occasion, recipient preferences, and budget with our curation team, and we will design a bespoke hamper with a visual mockup before crafting.',
  },
  {
    q: 'Which payment methods do you accept?',
    a: 'We accept UPI, Credit/Debit Cards, Net Banking, and Cash on Delivery (COD) on eligible orders.',
  },
  {
    q: 'How fast is dispatch?',
    a: 'Standard curated boxes dispatch within 24–48 hours. Personalized and bespoke hampers are handcrafted and dispatched within 2–4 business days.',
  },
];

const FaqSection = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="w-full bg-[#0b0908] py-20 border-t border-white/5">
      <div className="max-w-3xl mx-auto px-6 sm:px-10">
        <div className="text-center mb-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#e8772e] mb-2">
            Good to Know
          </p>
          <h2 className="font-luxury text-3xl sm:text-4xl text-[#f5f0e6]">
            Frequently asked questions
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl bg-[#13110f] border border-white/10 overflow-hidden transition"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left text-sm sm:text-[15px] font-medium text-[#f5f0e6] hover:text-white cursor-pointer"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#a89f91] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#f07b29]' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-xs sm:text-sm text-[#a89f91] leading-relaxed">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <p className="text-center text-xs text-[#a89f91] mt-8">
          Still curious?{' '}
          <Link
            to="/orders"
            className="text-[#f5f0e6] underline underline-offset-4 hover:text-[#f07b29] transition"
          >
            Track an order
          </Link>{' '}
          or reach us from the WhatsApp button below.
        </p>
      </div>
    </section>
  );
};

export default FaqSection;
