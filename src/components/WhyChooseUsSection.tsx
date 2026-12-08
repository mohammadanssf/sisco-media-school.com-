import React from 'react';
import { WHY_CHOOSE_ITEMS } from '../data/courses';

interface WhyChooseUsSectionProps {
  onJoinClick: () => void;
}

export const WhyChooseUsSection: React.FC<WhyChooseUsSectionProps> = ({ onJoinClick }) => {
  return (
    <section
      id="why-us"
      className="bg-[#0A1638] text-white py-20 lg:py-28 border-b border-white/10"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Editorial Thesis */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <p className="text-sm font-semibold text-[#9CB4FF] tracking-wide mb-3">
              Why Choose SISCO
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white leading-[1.14]">
              Built like a working studio, not a crowded lecture hall.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-300">
              Creative industries hire based on what you can produce, critique, and ship. Every
              pillar of SISCO Media School is engineered to build measurable competence and
              portfolio confidence.
            </p>

            {/* Adjacent Quantitative Proof Block */}
            <div className="mt-8 grid grid-cols-2 gap-6 pt-8 border-t border-white/15">
              <div>
                <div className="font-display text-2xl sm:text-3xl font-bold text-white tabular-nums">
                  4:1
                </div>
                <div className="text-xs text-slate-300 mt-1">
                  Practical Studio to Theory Ratio
                </div>
              </div>
              <div>
                <div className="font-display text-2xl sm:text-3xl font-bold text-white tabular-nums">
                  100%
                </div>
                <div className="text-xs text-slate-300 mt-1">
                  Mentor-Reviewed Final Portfolios
                </div>
              </div>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={onJoinClick}
                className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 text-sm font-semibold text-[#0A1638] bg-white hover:bg-[#E4EAFF] active:scale-[0.98] rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9CB4FF]"
              >
                Speak with an Advisor
              </button>
            </div>
          </div>

          {/* Right Numbered 5-Pillar List */}
          <div className="lg:col-span-7 divide-y divide-white/15 border-t border-b border-white/15">
            {WHY_CHOOSE_ITEMS.map((item) => (
              <div
                key={item.number}
                className="py-7 sm:py-8 grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-6 items-start group"
              >
                <div className="sm:col-span-2 flex items-center gap-3">
                  <span className="font-mono text-sm font-medium text-[#9CB4FF] tabular-nums">
                    {item.number}.
                  </span>
                </div>

                <div className="sm:col-span-10">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-white group-hover:text-[#9CB4FF] transition-colors duration-150">
                      {item.title}
                    </h3>
                    <span className="text-xs font-medium text-slate-400 tabular-nums">
                      {item.metric}
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-slate-300">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
