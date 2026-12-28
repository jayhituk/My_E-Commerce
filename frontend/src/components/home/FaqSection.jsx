import { useState } from 'react';
import { FAQS } from '../../data/homeData';

const FaqSection = () => {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <section className="max-w-3xl mx-auto px-6 py-16">
      <h2 className="font-luxury text-3xl sm:text-4xl text-center font-medium mb-10">
        FAQs
      </h2>
      <div className="divide-y divide-[#d4cab8] border-y border-[#d4cab8]">
        {FAQS.map((faq, idx) => (
          <div key={idx}>
            <button
              onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
              className="w-full py-4 flex justify-between items-center text-left text-sm font-medium text-[#2a2118]"
            >
              <span>{faq.q}</span>
              <span className="text-lg text-[#6d6052]">
                {openFaq === idx ? '−' : '+'}
              </span>
            </button>
            {openFaq === idx && (
              <p className="pb-4 text-xs text-[#5c5043] leading-relaxed">
                {faq.a}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default FaqSection;
