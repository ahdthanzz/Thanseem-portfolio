import React from 'react';
import { Shield } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../config/portfolioConfig';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#080D18] py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <Shield className="h-4 w-4 text-[#00E5FF]" />
          <span className="font-mono text-xs text-[#E5E7EB]">
            {PORTFOLIO_CONFIG.owner.name} · Network Technology &amp; Cybersecurity Portfolio
          </span>
        </div>

        <div className="flex items-center gap-4 font-mono text-xs text-[#94A3B8]">
          <span>{PORTFOLIO_CONFIG.owner.tagline}</span>
          <span aria-hidden="true">·</span>
          <span>© {year}</span>
        </div>
      </div>
    </footer>
  );
};
