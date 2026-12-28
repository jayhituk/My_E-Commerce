import { useState } from 'react';
import { STEPS } from '../../data/homeData';

const HowItWorks = () => {
  const [activeStep, setActiveStep] = useState(1);

  return (
    <section className="max-w-5xl mx-auto px-6 py-16">
      <div className="text-center mb-12">
        <h2 className="font-luxury text-3xl sm:text-4xl font-medium mb-2">
          How It Works
        </h2>
        <p className="text-xs text-[#6d6052]">
          Personalize and order your perfect gift in four simple steps.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-4">
          {STEPS.map((step) => {
            const isActive = activeStep === step.id;
            return (
              <button
                key={step.id}
                onClick={() => setActiveStep(step.id)}
                className={`w-full text-left flex gap-4 p-4 rounded-xl transition ${
                  isActive
                    ? 'bg-white shadow-sm border border-[#d8cebb]'
                    : 'hover:bg-white/50 border border-transparent'
                }`}
              >
                <span
                  className={`w-7 h-7 rounded-full shrink-0 flex items-center justify-center text-xs font-semibold ${
                    isActive
                      ? 'bg-[#2a2118] text-[#efe9dc]'
                      : 'bg-[#dfd6c5] text-[#5c5043]'
                  }`}
                >
                  {step.id}
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-[#2a2118]">
                    {step.title}
                  </h3>
                  <p className="text-xs text-[#6d6052] mt-1">{step.desc}</p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="flex justify-center">
          <div className="w-64 rounded-[2rem] bg-[#1a1512] p-3 shadow-xl text-center text-[#f5f0e6]">
            <div className="aspect-[9/16] rounded-[1.5rem] bg-gradient-to-b from-[#33261c] to-[#120e0b] p-6 flex flex-col justify-center items-center">
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#b6aa96] mb-3">
                Step {activeStep}
              </span>
              <h4 className="font-luxury text-2xl text-[#e8dec8] mb-3">
                {STEPS[activeStep - 1].title}
              </h4>
              <p className="text-xs text-[#c7bba8] leading-relaxed">
                {STEPS[activeStep - 1].desc}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
