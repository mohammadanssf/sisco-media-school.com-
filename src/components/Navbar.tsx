import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onJoinClick: () => void;
}

const SISCO_LOGO_SRC = '/assets/aistudio/WhatsApp_Image_2026-09-09_at_4.09.26_PM_ef196aa2.jpeg';

export const Navbar: React.FC<NavbarProps> = ({ onJoinClick }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Courses', href: '#courses' },
    { label: 'Why Us', href: '#why-us' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 border-b border-white/10 ${
        scrolled ? 'bg-[#050C21]/95 backdrop-blur-md shadow-md' : 'bg-[#060E24]'
      }`}
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-8">
          {/* Zone 1: SISCO Logo in crisp white emblem frame + White Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#home');
            }}
            className="flex items-center gap-3 text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9CB4FF] rounded-sm"
          >
            <span className="h-11 w-11 rounded-lg bg-white p-0.5 overflow-hidden flex items-center justify-center shrink-0">
              <img
                src={SISCO_LOGO_SRC}
                alt="SISCO Logo"
                className="h-12 w-12 max-w-none object-contain"
              />
            </span>
            <span className="font-display text-lg font-bold tracking-tight text-white">
              SISCO Media School
            </span>
          </a>

          {/* Zone 2: 4 Single-line Nav Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300"
          >
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className="relative py-1 text-slate-200 hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-[#9CB4FF] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-150 after:origin-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9CB4FF] rounded-sm"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onJoinClick();
              }}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-[#060E24] bg-white hover:bg-[#E4EAFF] active:scale-[0.98] rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9CB4FF]"
            >
              Join Now
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-white hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#9CB4FF]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#0A1638] border-t border-white/10 px-4 py-4 space-y-2">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.href);
              }}
              className="flex items-center min-h-[44px] px-3 rounded-lg text-base font-medium text-white hover:bg-white/10 transition-colors"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onJoinClick();
              }}
              className="w-full min-h-[44px] px-5 py-2.5 text-sm font-semibold text-[#060E24] bg-white hover:bg-[#E4EAFF] rounded-lg transition-colors cursor-pointer"
            >
              Join Now
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
