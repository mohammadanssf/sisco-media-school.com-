import React, { useState } from 'react';
import { ArrowRight, PlayCircle } from 'lucide-react';

interface HeroProps {
  onExploreCourses: () => void;
  onContactClick: () => void;
}

const HERO_METRICS = [
  { value: '05', label: 'Career-Track Programs' },
  { value: '80%', label: 'Hands-On Studio Practice' },
  { value: '15 Max', label: 'Students Per Cohort' },
  { value: 'Kerala', label: 'Campus & Hybrid Learning' },
];

export const Hero: React.FC<HeroProps> = ({ onExploreCourses, onContactClick }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="home"
      className="relative bg-[#07112B] text-white border-b border-white/10 overflow-hidden"
    >
      {/* Subtle dark-navy architectural aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(35,62,155,0.4),transparent_58%)]"
      />

      <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 pt-12 pb-12 lg:pt-20 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-medium tracking-wide text-[#9CB4FF] mb-4">
              SISCO Media School <span aria-hidden="true" className="mx-1.5 text-slate-500">·</span> Kerala, India
            </p>

            <h1 className="font-display text-[clamp(2.35rem,4.5vw,3.85rem)] font-bold leading-[1.08] tracking-tight text-white">
              Learn Today, Lead Tomorrow.
            </h1>

            <p className="mt-4 font-display text-xl sm:text-2xl font-medium text-slate-100 tracking-tight">
              Build Your Future with Creative Skills.
            </p>

            <p className="mt-5 text-base leading-relaxed text-slate-300 max-w-xl">
              Master Graphic Designing, Digital Marketing, Video Editing, UI/UX Designing, and AI
              Tools &amp; Development inside mentor-led creative studios built for real industry careers.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExploreCourses}
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 text-sm font-semibold text-[#07112B] bg-white hover:bg-[#E4EAFF] active:scale-[0.98] rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9CB4FF]"
              >
                Explore Courses
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onContactClick}
                className="inline-flex items-center justify-center min-h-[46px] px-6 py-3 text-sm font-semibold text-white border border-white/30 hover:border-white/75 hover:bg-white/10 active:scale-[0.98] rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9CB4FF]"
              >
                Contact Us
              </button>
            </div>
          </div>

          {/* Right Studio Media Column */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full min-h-[280px] sm:min-h-[360px] lg:h-full rounded-xl overflow-hidden border border-white/15 bg-[#0D1B42]">
              {!imgError ? (
                <img
                  src="/src/assets/images/hero_media_school_1796723304206.jpg"
                  alt="Students collaborating with a creative mentor inside SISCO Media School studio"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-center lg:h-full"
                />
              ) : (
                <div className="w-full h-full min-h-[320px] flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#07112B] via-[#0D1B42] to-[#1D2B7F]">
                  <PlayCircle className="w-12 h-12 text-[#9CB4FF] mb-3" />
                  <p className="font-display text-lg font-semibold text-white">
                    SISCO Creative Studio Lab
                  </p>
                  <p className="text-sm text-slate-300 mt-1">
                    Practical Design, Media &amp; AI Training · Kerala
                  </p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07112B]/70 via-transparent to-transparent"
              />
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Studio Strip Below Hero Split */}
        <div className="mt-12 pt-8 border-t border-white/15 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {HERO_METRICS.map((metric) => (
            <div key={metric.label} className="space-y-1">
              <div className="font-display text-2xl sm:text-3xl font-bold text-white tabular-nums tracking-tight">
                {metric.value}
              </div>
              <div className="text-sm text-slate-300">{metric.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
