import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ChevronRight,
  Download,
  Mail,
  Network,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../config/portfolioConfig';

interface HeroSectionProps {
  onDownloadCv: () => void;
  onExploreRtCyber: () => void;
}

const TERMINAL_TABS = [
  {
    id: 'profile',
    label: 'profile.sh',
    command: 'cat ~/profile.conf',
    lines: [
      { key: 'USER', value: 'Thanseem Ahamed', accent: 'text-[#E5E7EB]' },
      { key: 'DEGREE', value: 'B.Tech – Network Technology (2023–2027)', accent: 'text-[#00E5FF]' },
      { key: 'OS_ENV', value: 'Kali Linux / Linux / Windows', accent: 'text-[#22C55E]' },
      { key: 'SCRIPTING', value: 'Bash Scripting · Linux CLI', accent: 'text-[#C4B5FD]' },
      { key: 'PROJECT', value: 'RT CYBER – Networking Toolkit', accent: 'text-[#00E5FF]' },
      { key: 'STATUS', value: 'Learning. Exploring. Securing.', accent: 'text-[#22C55E]' },
    ],
  },
  {
    id: 'focus',
    label: 'focus.txt',
    command: 'cat ~/learning-focus.txt',
    lines: [
      { key: 'NETWORKING', value: 'TCP/IP · DNS · DHCP · Subnetting · OSPF', accent: 'text-[#00E5FF]' },
      { key: 'LAB_TOOLS', value: 'Nmap · Burp Suite · Subfinder · FFUF', accent: 'text-[#22C55E]' },
      { key: 'STUDYING', value: 'Web App Security · OWASP Top 10', accent: 'text-[#C4B5FD]' },
      { key: 'PRACTICE', value: 'Authorized Cybersecurity Labs Only', accent: 'text-[#E5E7EB]' },
    ],
  },
] as const;

export const HeroSection: React.FC<HeroSectionProps> = ({
  onDownloadCv,
  onExploreRtCyber,
}) => {
  const roles = PORTFOLIO_CONFIG.owner.rotatingRoles;
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedRole, setDisplayedRole] = useState<string>(roles[0]);
  const [isDeleting, setIsDeleting] = useState(false);
  const [activeTab, setActiveTab] = useState<'profile' | 'focus'>('profile');

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setDisplayedRole(roles[0]);
      return;
    }

    const currentTarget = roles[roleIndex];
    let timeoutId: number;

    if (!isDeleting && displayedRole.length < currentTarget.length) {
      timeoutId = window.setTimeout(() => {
        setDisplayedRole(currentTarget.slice(0, displayedRole.length + 1));
      }, 65);
    } else if (!isDeleting && displayedRole.length === currentTarget.length) {
      timeoutId = window.setTimeout(() => {
        setIsDeleting(true);
      }, 2100);
    } else if (isDeleting && displayedRole.length > 0) {
      timeoutId = window.setTimeout(() => {
        setDisplayedRole(currentTarget.slice(0, displayedRole.length - 1));
      }, 36);
    } else {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => window.clearTimeout(timeoutId);
  }, [displayedRole, isDeleting, roleIndex, roles]);

  const activeTerminal = TERMINAL_TABS.find((t) => t.id === activeTab) ?? TERMINAL_TABS[0];

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 sm:pt-28 sm:pb-24 overflow-hidden"
    >
      {/* Ambient soft radial glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -left-24 h-96 w-96 rounded-full bg-[#00E5FF]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 -right-24 h-96 w-96 rounded-full bg-[#8B5CF6]/12 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-6">
            {/* Terminal prompt badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-[#22C55E]/30 bg-[#0D1424]/90 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-[#22C55E] animate-pulse" aria-hidden="true" />
              <code className="font-mono text-xs sm:text-sm text-[#22C55E]">
                {PORTFOLIO_CONFIG.owner.terminalPrompt}
              </code>
              <span className="font-mono text-xs text-[#94A3B8]">./init_portfolio.sh</span>
            </div>

            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold tracking-tight text-[#E5E7EB] leading-[1.12]">
                Hello, I&apos;m{' '}
                <span className="bg-gradient-to-r from-[#00E5FF] via-[#67E8F9] to-[#8B5CF6] bg-clip-text text-transparent">
                  Thanseem Ahamed.
                </span>
              </h1>

              <p className="text-xl sm:text-2xl font-semibold text-[#E5E7EB]/95">
                {PORTFOLIO_CONFIG.owner.headline}
              </p>

              {/* Rotating typing role */}
              <div className="flex flex-wrap items-center gap-2 font-mono text-sm sm:text-base pt-1">
                <span className="text-[#8B5CF6] font-semibold">
                  {PORTFOLIO_CONFIG.owner.tagline}
                </span>
                <span className="text-[#94A3B8]" aria-hidden="true">
                  //
                </span>
                <span className="inline-flex items-center text-[#00E5FF] min-h-[1.5rem]">
                  <span>{displayedRole}</span>
                  <span className="terminal-cursor ml-1.5" aria-hidden="true" />
                </span>
              </div>
            </div>

            <p className="max-w-2xl text-base sm:text-lg text-[#94A3B8] leading-relaxed">
              {PORTFOLIO_CONFIG.owner.heroDescription}
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#00E5FF] to-[#0EA5E9] text-[#080D18] font-semibold text-sm shadow-[0_8px_28px_-8px_rgba(0,229,255,0.65)] hover:brightness-110 transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF]"
              >
                <span>View My Projects</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={onExploreRtCyber}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[#8B5CF6]/50 bg-[#8B5CF6]/15 text-[#E5E7EB] font-semibold text-sm hover:bg-[#8B5CF6]/25 hover:border-[#8B5CF6]/80 transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
              >
                <Terminal className="h-4 w-4 text-[#C4B5FD]" />
                <span>Explore RT CYBER</span>
              </button>

              <button
                type="button"
                onClick={onDownloadCv}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-white/15 bg-[#111827]/80 text-[#E5E7EB] font-medium text-sm hover:border-[#00E5FF]/45 hover:text-[#00E5FF] transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF]"
              >
                <Download className="h-4 w-4" />
                <span>Download CV</span>
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-white/12 bg-transparent text-[#94A3B8] font-medium text-sm hover:text-[#E5E7EB] hover:border-white/25 hover:bg-white/5 transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF]"
              >
                <Mail className="h-4 w-4" />
                <span>Contact Me</span>
              </button>
            </div>

            {/* Quick factual indicators */}
            <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl">
              <div className="rounded-xl border border-white/10 bg-[#0D1424]/75 px-4 py-3 flex items-center gap-3">
                <Network className="h-5 w-5 text-[#00E5FF] shrink-0" />
                <div>
                  <p className="text-xs font-mono text-[#94A3B8]">DEGREE TRACK</p>
                  <p className="text-sm font-semibold text-[#E5E7EB]">B.Tech Network Tech</p>
                </div>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#0D1424]/75 px-4 py-3 flex items-center gap-3">
                <Terminal className="h-5 w-5 text-[#22C55E] shrink-0" />
                <div>
                  <p className="text-xs font-mono text-[#94A3B8]">PRIMARY TOOLKIT</p>
                  <p className="text-sm font-semibold text-[#E5E7EB]">RT CYBER (Bash)</p>
                </div>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#0D1424]/75 px-4 py-3 flex items-center gap-3">
                <ShieldCheck className="h-5 w-5 text-[#8B5CF6] shrink-0" />
                <div>
                  <p className="text-xs font-mono text-[#94A3B8]">LAB DISCIPLINE</p>
                  <p className="text-sm font-semibold text-[#E5E7EB]">Authorized Labs</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Animated Terminal + Visual Topology Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl glass-card cyber-glow-border overflow-hidden shadow-2xl">
              {/* Terminal Top Chrome */}
              <div className="flex items-center justify-between px-4 py-3 bg-[#0D1424] border-b border-white/10">
                <div className="flex items-center gap-2" aria-hidden="true">
                  <span className="h-3 w-3 rounded-full bg-rose-500/80" />
                  <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                  <span className="h-3 w-3 rounded-full bg-[#22C55E]/85" />
                </div>
                <div className="flex items-center gap-1 rounded-lg bg-[#080D18] p-1 border border-white/10">
                  {TERMINAL_TABS.map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`px-2.5 py-1 rounded-md font-mono text-[11px] transition-colors cursor-pointer ${
                        activeTab === tab.id
                          ? 'bg-[#00E5FF]/15 text-[#00E5FF]'
                          : 'text-[#94A3B8] hover:text-[#E5E7EB]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Terminal Body */}
              <div className="p-5 sm:p-6 font-mono text-xs sm:text-sm space-y-4 bg-[#080D18]/85">
                <div className="flex items-center gap-2 text-[#22C55E]">
                  <span>{PORTFOLIO_CONFIG.owner.terminalPrompt}</span>
                  <span className="text-[#E5E7EB]">{activeTerminal.command}</span>
                </div>

                <div className="space-y-2.5 border-l-2 border-[#00E5FF]/25 pl-3.5">
                  {activeTerminal.lines.map((line) => (
                    <div
                      key={line.key}
                      className="grid grid-cols-1 sm:grid-cols-[112px_1fr] gap-0.5 sm:gap-2"
                    >
                      <span className="text-[#94A3B8]">{line.key}:</span>
                      <span className={line.accent}>{line.value}</span>
                    </div>
                  ))}
                </div>

                {/* Subtle Network Security Architecture Visual */}
                <div className="pt-3 border-t border-white/10">
                  <div className="flex items-center justify-between text-[11px] text-[#94A3B8] mb-2.5">
                    <span>SYSTEM_TOPOLOGY // LAB_FLOW</span>
                    <span className="text-[#22C55E]">● ACTIVE_LEARNING</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-center text-[11px]">
                    <div className="rounded-lg border border-[#00E5FF]/25 bg-[#0D1424] px-2 py-2.5">
                      <p className="text-[#00E5FF] font-semibold">Network</p>
                      <p className="text-[#94A3B8] text-[10px] mt-0.5">TCP/IP · DNS</p>
                    </div>
                    <div className="rounded-lg border border-[#8B5CF6]/30 bg-[#0D1424] px-2 py-2.5">
                      <p className="text-[#C4B5FD] font-semibold">Linux CLI</p>
                      <p className="text-[#94A3B8] text-[10px] mt-0.5">Bash · Kali</p>
                    </div>
                    <div className="rounded-lg border border-[#22C55E]/30 bg-[#0D1424] px-2 py-2.5">
                      <p className="text-[#22C55E] font-semibold">Security</p>
                      <p className="text-[#94A3B8] text-[10px] mt-0.5">Labs · OWASP</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1 text-xs text-[#94A3B8]">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[#22C55E]">{PORTFOLIO_CONFIG.owner.terminalPrompt}</span>
                    <span className="terminal-cursor" aria-hidden="true" />
                  </div>
                  <button
                    type="button"
                    onClick={() => scrollToSection('rt-cyber')}
                    className="inline-flex items-center gap-1 text-[#00E5FF] hover:underline cursor-pointer"
                  >
                    <span>Inspect RT CYBER</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
