import React, { useEffect, useState } from 'react';
import { Download, Menu, Shield, X } from 'lucide-react';
import { NavSectionId } from '../hooks/useActiveSection';

interface NavItem {
  id: NavSectionId;
  label: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'rt-cyber', label: 'RT CYBER' },
  { id: 'labs', label: 'Labs' },
  { id: 'learning', label: 'Learning' },
  { id: 'contact', label: 'Contact' },
];

interface NavbarProps {
  activeSection: NavSectionId;
  onDownloadCv: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onDownloadCv }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (id: NavSectionId) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#080D18]/88 backdrop-blur-xl border-b border-white/10 shadow-[0_8px_30px_-15px_rgba(0,0,0,0.85)]'
          : 'bg-[#080D18]/55 backdrop-blur-md border-b border-white/5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 sm:h-18 items-center justify-between gap-4">
          {/* Brand */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF] rounded-lg px-1.5 py-1"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#00E5FF]/35 bg-[#0D1424] text-[#00E5FF] group-hover:border-[#00E5FF]/70 group-hover:shadow-[0_0_18px_-4px_rgba(0,229,255,0.45)] transition-all">
              <Shield className="h-4 w-4" />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="font-mono text-sm font-semibold text-[#E5E7EB] tracking-tight">
                thanseem<span className="text-[#00E5FF]">@portfolio</span>
              </span>
              <span className="font-mono text-[10px] text-[#94A3B8] hidden sm:block">
                ~/network-security
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF] ${
                    isActive
                      ? 'text-[#00E5FF] bg-[#00E5FF]/10'
                      : 'text-[#94A3B8] hover:text-[#E5E7EB] hover:bg-white/5'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-3 bottom-1 h-0.5 rounded-full bg-gradient-to-r from-[#00E5FF] to-[#8B5CF6]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Desktop CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onDownloadCv}
              className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-[#00E5FF]/35 bg-[#00E5FF]/10 text-[#00E5FF] text-xs font-semibold tracking-wide hover:bg-[#00E5FF]/20 hover:border-[#00E5FF]/60 transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download CV</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-menu"
              className="lg:hidden inline-flex items-center justify-center p-2 rounded-lg border border-white/10 bg-[#0D1424] text-[#E5E7EB] hover:border-[#00E5FF]/40 hover:text-[#00E5FF] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF]"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {mobileOpen && (
        <div
          id="mobile-nav-menu"
          className="lg:hidden border-t border-white/10 bg-[#080D18]/98 backdrop-blur-xl px-4 pt-3 pb-5 space-y-1.5 shadow-2xl"
        >
          <nav aria-label="Mobile navigation" className="grid grid-cols-2 gap-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#00E5FF]/12 text-[#00E5FF] border border-[#00E5FF]/30'
                      : 'text-[#94A3B8] hover:text-[#E5E7EB] hover:bg-white/5 border border-transparent'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="h-1.5 w-1.5 rounded-full bg-[#22C55E]" />}
                </a>
              );
            })}
          </nav>
          <div className="pt-2 border-t border-white/10">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onDownloadCv();
              }}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-[#00E5FF]/40 bg-[#00E5FF]/12 text-[#00E5FF] text-sm font-semibold hover:bg-[#00E5FF]/20 transition-colors cursor-pointer"
            >
              <Download className="h-4 w-4" />
              <span>Download CV</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
