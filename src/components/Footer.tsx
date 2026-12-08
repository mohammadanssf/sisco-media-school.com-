import React from 'react';
import { COURSES, CourseItem } from '../data/courses';

interface FooterProps {
  onSelectCourse: (course: CourseItem) => void;
}

const SISCO_LOGO_SRC = '/assets/aistudio/WhatsApp_Image_2026-09-09_at_4.09.26_PM_ef196aa2.jpeg';

export const Footer: React.FC<FooterProps> = ({ onSelectCourse }) => {
  const scrollToSection = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#04091A] text-slate-300 border-t border-white/10">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column with Uploaded SISCO Logo */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#home');
              }}
              className="inline-flex items-center gap-3.5 text-white"
            >
              <div className="bg-white rounded-xl p-2 shrink-0">
                <img
                  src={SISCO_LOGO_SRC}
                  alt="SISCO Logo"
                  className="h-16 w-16 object-contain"
                />
              </div>
              <span className="font-display text-lg font-bold tracking-tight whitespace-nowrap">
                SISCO Media School
              </span>
            </a>
            <p className="text-sm leading-relaxed text-slate-400 max-w-xs">
              Learn Today, Lead Tomorrow. Creative media and digital skills training in Kerala,
              India.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white mb-4">Navigation</h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Home', href: '#home' },
                { label: 'About Us', href: '#about' },
                { label: 'Courses', href: '#courses' },
                { label: 'Why Choose Us', href: '#why-us' },
                { label: 'Contact Us', href: '#contact' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs Column */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white mb-4">Programs</h3>
            <ul className="space-y-2.5 text-sm">
              {COURSES.map((course) => (
                <li key={course.id}>
                  <button
                    type="button"
                    onClick={() => onSelectCourse(course)}
                    className="text-left text-slate-400 hover:text-white transition-colors cursor-pointer"
                  >
                    {course.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white mb-4">Admissions Office</h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>Kerala, India</li>
              <li>
                <a
                  href="tel:+919847054321"
                  className="hover:text-white transition-colors tabular-nums"
                >
                  +91 98470 54321
                </a>
              </li>
              <li>
                <a
                  href="mailto:admissions@siscomediaschool.in"
                  className="hover:text-white transition-colors break-all"
                >
                  admissions@siscomediaschool.in
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} SISCO Media School. All rights reserved.</p>
          <p>Creative Media &amp; Digital Skills Institution · Kerala, India</p>
        </div>
      </div>
    </footer>
  );
};
