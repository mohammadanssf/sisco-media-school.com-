import React, { useState } from 'react';
import { Compass, Target, Layers } from 'lucide-react';
import { PRACTICAL_APPROACH_STEPS } from '../data/courses';

export const AboutSection: React.FC = () => {
  const [activeStepId, setActiveStepId] = useState<string>(PRACTICAL_APPROACH_STEPS[0].id);
  const activeStep =
    PRACTICAL_APPROACH_STEPS.find((s) => s.id === activeStepId) || PRACTICAL_APPROACH_STEPS[0];

  return (
    <section
      id="about"
      className="bg-[#0A1638] text-white py-20 lg:py-28 border-b border-white/10"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Institutional Introduction Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#9CB4FF] tracking-wide mb-3">
              About SISCO Media School
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white leading-[1.15]">
              A creative media &amp; digital skills academy built around studio craft.
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-5 text-base leading-relaxed text-slate-300">
            <p>
              Based in Kerala, India, <strong className="font-semibold text-white">SISCO Media School</strong> trains aspiring designers, storytellers, digital marketers, and builders for modern creative and technology careers. We bridge the gap between classroom theory and how real agencies, production houses, and product teams ship work.
            </p>
            <p>
              Instead of passive slide lectures, students learn inside structured studio cohorts—working on brand identity systems, live performance campaigns, colour-graded films, interactive UI prototypes, and applied AI tools under the guidance of working industry practitioners.
            </p>
          </div>
        </div>

        {/* Vision, Mission, Practical Approach Pillars */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 border-t border-b border-white/15 divide-y md:divide-y-0 md:divide-x divide-white/15">
          <div className="py-8 md:pr-8">
            <div className="flex items-center gap-2.5 text-white mb-3">
              <Compass className="w-5 h-5 text-[#9CB4FF]" />
              <h3 className="font-display text-xl font-bold">Our Vision</h3>
            </div>
            <p className="text-sm leading-relaxed text-slate-300">
              To shape Kerala&apos;s next generation of creative directors, digital strategists, and
              AI-fluent product builders capable of competing in global studios from day one.
            </p>
          </div>

          <div className="py-8 md:px-8">
            <div className="flex items-center gap-2.5 text-white mb-3">
              <Target className="w-5 h-5 text-[#9CB4FF]" />
              <h3 className="font-display text-xl font-bold">Our Mission</h3>
            </div>
            <p className="text-sm leading-relaxed text-slate-300">
              To deliver accessible, mentor-led practical training that transforms raw creative
              curiosity into verified portfolios, client readiness, and sustainable careers.
            </p>
          </div>

          <div className="py-8 md:pl-8">
            <div className="flex items-center gap-2.5 text-white mb-3">
              <Layers className="w-5 h-5 text-[#9CB4FF]" />
              <h3 className="font-display text-xl font-bold">Practical Learning</h3>
            </div>
            <p className="text-sm leading-relaxed text-slate-300">
              Every subject follows a real production cycle: creative brief, studio execution,
              critique review, and documented case-study publication.
            </p>
          </div>
        </div>

        {/* Interactive Studio Learning Method */}
        <div className="mt-16 bg-[#0E1E4B] border border-white/15 rounded-xl p-6 sm:p-10">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 pb-8 border-b border-white/15">
            <div>
              <p className="text-sm font-semibold text-[#9CB4FF]">Practical Learning Approach</p>
              <h3 className="font-display text-2xl font-bold text-white mt-1">
                How a typical studio week works at SISCO
              </h3>
            </div>

            <div
              role="tablist"
              aria-label="Practical Learning Steps"
              className="flex flex-wrap gap-2"
            >
              {PRACTICAL_APPROACH_STEPS.map((item) => {
                const isActive = item.id === activeStep.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveStepId(item.id)}
                    className={`min-h-[40px] px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#9CB4FF] ${
                      isActive
                        ? 'bg-white text-[#0A1638] font-semibold'
                        : 'bg-[#07112B] text-slate-300 border border-white/15 hover:border-white/40 hover:text-white'
                    }`}
                  >
                    <span className="font-mono text-xs mr-1.5 opacity-80 tabular-nums">
                      {item.step}.
                    </span>
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8">
              <div className="text-xs font-mono text-[#9CB4FF] font-medium mb-2 tabular-nums">
                Stage {activeStep.step} of 04
              </div>
              <h4 className="font-display text-xl sm:text-2xl font-bold text-white">
                {activeStep.title}
              </h4>
              <p className="mt-3 text-base text-slate-300 leading-relaxed max-w-2xl">
                {activeStep.summary}
              </p>
            </div>
            <div className="lg:col-span-4 bg-[#07112B] border border-white/15 rounded-lg p-5">
              <div className="text-xs font-semibold text-[#9CB4FF]">Weekly Milestone</div>
              <div className="mt-1.5 text-sm font-semibold text-white">
                {activeStep.deliverable}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
