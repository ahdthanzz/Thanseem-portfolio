import React, { useEffect } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Clock,
  Code2,
  ExternalLink,
  FolderGit2,
  ImageIcon,
  Layers,
  Terminal,
  Wrench,
  X,
} from 'lucide-react';
import { PORTFOLIO_CONFIG, isConfiguredUrl } from '../config/portfolioConfig';
import { RT_CYBER_PROJECT } from '../data/rtCyber';

interface RtCyberDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUnconfiguredRepo: () => void;
}

const SECTION_LINKS = [
  { id: 'rtc-intro', label: 'A. Introduction' },
  { id: 'rtc-tools', label: 'B. Technologies' },
  { id: 'rtc-features', label: 'C. Features' },
  { id: 'rtc-impl', label: 'D. Implementation' },
  { id: 'rtc-screenshots', label: 'E. Screenshots' },
  { id: 'rtc-install', label: 'F. Installation' },
  { id: 'rtc-outcomes', label: 'G. Outcomes' },
];

export const RtCyberDetailsModal: React.FC<RtCyberDetailsModalProps> = ({
  isOpen,
  onClose,
  onUnconfiguredRepo,
}) => {
  const repoUrl = PORTFOLIO_CONFIG.projects.rtCyberGithubUrl;
  const hasRepoUrl = isConfiguredUrl(repoUrl);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const scrollToDetailSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#080D18]/95 backdrop-blur-xl overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="rt-cyber-details-title"
    >
      {/* Top Sticky Bar */}
      <div className="sticky top-0 z-20 bg-[#080D18]/92 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-white/15 bg-[#0D1424] text-sm font-medium text-[#E5E7EB] hover:border-[#00E5FF]/50 hover:text-[#00E5FF] transition-colors cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Portfolio</span>
            </button>
            <div className="hidden sm:block">
              <p className="font-mono text-[11px] text-[#00E5FF]">PROJECT DETAILS // PERSONAL</p>
              <p className="text-base font-bold text-[#E5E7EB]">
                {RT_CYBER_PROJECT.name}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {hasRepoUrl ? (
              <a
                href={repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-[#00E5FF]/40 bg-[#00E5FF]/12 text-[#00E5FF] text-xs font-semibold hover:bg-[#00E5FF]/20 transition-colors"
              >
                <FolderGit2 className="h-4 w-4" />
                <span>GitHub Repository</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            ) : (
              <button
                type="button"
                onClick={onUnconfiguredRepo}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-white/15 bg-[#0D1424] text-xs font-medium text-[#E5E7EB] hover:border-[#00E5FF]/45 hover:text-[#00E5FF] transition-colors cursor-pointer"
              >
                <FolderGit2 className="h-4 w-4 text-[#00E5FF]" />
                <span>GitHub Repository (Configure)</span>
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="Close RT CYBER details"
              className="p-2 rounded-lg border border-white/10 bg-[#0D1424] text-[#94A3B8] hover:text-[#E5E7EB] transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Section Anchor Pills */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-3 flex items-center gap-1.5 overflow-x-auto">
          {SECTION_LINKS.map((sec) => (
            <button
              key={sec.id}
              type="button"
              onClick={() => scrollToDetailSection(sec.id)}
              className="shrink-0 px-3 py-1 rounded-md border border-white/10 bg-[#0D1424] font-mono text-xs text-[#94A3B8] hover:text-[#00E5FF] hover:border-[#00E5FF]/35 transition-colors cursor-pointer"
            >
              {sec.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        {/* Top Metadata Header */}
        <div className="glass-card cyber-glow-border rounded-2xl p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2.5 mb-4">
            <span className="px-3 py-1 rounded-full border border-[#00E5FF]/40 bg-[#00E5FF]/12 font-mono text-xs text-[#00E5FF]">
              {RT_CYBER_PROJECT.projectType}
            </span>
            <span className="px-3 py-1 rounded-full border border-[#8B5CF6]/40 bg-[#8B5CF6]/12 font-mono text-xs text-[#C4B5FD]">
              Platform: {RT_CYBER_PROJECT.platform}
            </span>
            <span className="px-3 py-1 rounded-full border border-amber-400/35 bg-amber-400/10 font-mono text-xs text-amber-300">
              {RT_CYBER_PROJECT.status}
            </span>
          </div>
          <h1 id="rt-cyber-details-title" className="text-3xl sm:text-4xl font-extrabold text-[#E5E7EB]">
            {RT_CYBER_PROJECT.name}
          </h1>
          <p className="mt-3 text-base text-[#94A3B8] leading-relaxed max-w-3xl">
            {RT_CYBER_PROJECT.overview}
          </p>
        </div>

        {/* A. Project Introduction */}
        <section id="rtc-intro" className="glass-card rounded-2xl p-6 sm:p-8 space-y-4 scroll-mt-32">
          <div className="flex items-center gap-2.5">
            <Terminal className="h-5 w-5 text-[#00E5FF]" />
            <h3 className="text-xl font-bold text-[#E5E7EB]">A. Project Introduction</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-[#94A3B8] leading-relaxed">
            <div className="rounded-xl border border-white/10 bg-[#080D18]/75 p-5 space-y-2">
              <p className="font-mono text-xs text-[#00E5FF] uppercase">Purpose &amp; Motivation</p>
              <p>{RT_CYBER_PROJECT.introduction.purpose}</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#080D18]/75 p-5 space-y-2">
              <p className="font-mono text-xs text-[#8B5CF6] uppercase">Tasks Aimed to Simplify</p>
              <p>{RT_CYBER_PROJECT.introduction.problemAddressed}</p>
            </div>
          </div>
          <p className="font-mono text-xs text-[#22C55E]">
            Note: {RT_CYBER_PROJECT.introduction.scopeNote}
          </p>
        </section>

        {/* B. Tools and Technologies */}
        <section id="rtc-tools" className="glass-card rounded-2xl p-6 sm:p-8 space-y-5 scroll-mt-32">
          <div className="flex items-center gap-2.5">
            <Wrench className="h-5 w-5 text-[#00E5FF]" />
            <h3 className="text-xl font-bold text-[#E5E7EB]">B. Tools and Technologies</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {RT_CYBER_PROJECT.toolsAndTechnologies.map((item) => (
              <div
                key={item.name}
                className="rounded-xl border border-white/10 bg-[#080D18]/80 p-4 space-y-1.5"
              >
                <p className="font-mono text-sm font-semibold text-[#00E5FF]">{item.name}</p>
                <p className="text-xs text-[#94A3B8] leading-relaxed">{item.role}</p>
              </div>
            ))}
          </div>
        </section>

        {/* C. Features (Strictly Verified / Pending Source Separation) */}
        <section id="rtc-features" className="glass-card rounded-2xl p-6 sm:p-8 space-y-5 scroll-mt-32">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Layers className="h-5 w-5 text-[#8B5CF6]" />
              <h3 className="text-xl font-bold text-[#E5E7EB]">C. Features</h3>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-amber-400/35 bg-amber-400/10 font-mono text-xs text-amber-300">
              <Clock className="h-3.5 w-3.5" />
              Source Verification Pending
            </span>
          </div>

          <div className="rounded-xl border border-amber-400/30 bg-amber-400/8 p-4 flex items-start gap-3">
            <AlertTriangle className="h-5 w-5 text-amber-300 shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm text-[#E5E7EB]/90 leading-relaxed">
              <p className="font-semibold text-amber-200 mb-1">
                Verified Feature Integrity Policy
              </p>
              <p className="text-[#94A3B8]">
                The RT CYBER source code files were not present in this workspace when building the
                portfolio. Therefore, none of the potential categories below are represented as
                completed or implemented features yet. Once the Bash source scripts are added and
                inspected, verified modules can be marked active in{' '}
                <code className="text-[#00E5FF]">src/data/rtCyber.ts</code>.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {RT_CYBER_PROJECT.potentialFeatures.map((feat) => (
              <div
                key={feat.id}
                className="rounded-xl border border-white/10 bg-[#080D18]/80 p-4 space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-sm font-semibold text-[#E5E7EB]">{feat.name}</h4>
                  <span className="px-2.5 py-0.5 rounded-full border border-amber-400/30 bg-amber-400/10 font-mono text-[10px] text-amber-300">
                    Pending Source Check
                  </span>
                </div>
                <p className="text-xs text-[#94A3B8] leading-relaxed">{feat.description}</p>
                <div className="flex flex-wrap gap-1.5">
                  {feat.relatedConcepts.map((concept) => (
                    <span
                      key={concept}
                      className="px-2 py-0.5 rounded bg-[#0D1424] border border-white/8 font-mono text-[10px] text-[#94A3B8]"
                    >
                      {concept}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* D. Technical Implementation */}
        <section id="rtc-impl" className="glass-card rounded-2xl p-6 sm:p-8 space-y-5 scroll-mt-32">
          <div className="flex items-center gap-2.5">
            <Code2 className="h-5 w-5 text-[#22C55E]" />
            <h3 className="text-xl font-bold text-[#E5E7EB]">D. Technical Implementation</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {RT_CYBER_PROJECT.technicalImplementation.map((area) => (
              <div
                key={area.title}
                className="rounded-xl border border-white/10 bg-[#080D18]/80 p-4 space-y-2"
              >
                <h4 className="text-sm font-semibold text-[#E5E7EB]">{area.title}</h4>
                <p className="text-xs text-[#94A3B8] leading-relaxed">{area.confirmedContext}</p>
                <p className="font-mono text-[11px] text-amber-300/90 border-t border-white/8 pt-2">
                  {area.verificationNote}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* E. Screenshots Gallery */}
        <section
          id="rtc-screenshots"
          className="glass-card rounded-2xl p-6 sm:p-8 space-y-5 scroll-mt-32"
        >
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-2.5">
              <ImageIcon className="h-5 w-5 text-[#00E5FF]" />
              <h3 className="text-xl font-bold text-[#E5E7EB]">E. Screenshots Gallery</h3>
            </div>
            <span className="font-mono text-xs text-[#94A3B8]">
              Placeholders shown until actual terminal captures are supplied
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {RT_CYBER_PROJECT.screenshots.map((shot) => (
              <div
                key={shot.id}
                className="rounded-xl border border-dashed border-white/20 bg-[#080D18]/85 p-5 flex flex-col justify-between min-h-[210px]"
              >
                <div className="flex flex-col items-center justify-center text-center py-6">
                  <ImageIcon className="h-8 w-8 text-[#00E5FF]/60 mb-2.5" />
                  <p className="font-mono text-xs font-semibold text-[#E5E7EB]">{shot.title}</p>
                  <span className="mt-1.5 px-2.5 py-0.5 rounded bg-[#0D1424] border border-white/10 font-mono text-[10px] text-[#00E5FF]">
                    {shot.placeholderLabel}
                  </span>
                </div>
                <p className="text-xs text-[#94A3B8] border-t border-white/10 pt-3 leading-relaxed">
                  {shot.caption}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* F. Installation and Usage */}
        <section id="rtc-install" className="glass-card rounded-2xl p-6 sm:p-8 space-y-5 scroll-mt-32">
          <div className="flex items-center gap-2.5">
            <Terminal className="h-5 w-5 text-[#22C55E]" />
            <h3 className="text-xl font-bold text-[#E5E7EB]">F. Installation and Usage</h3>
          </div>
          <p className="text-sm text-[#94A3B8] leading-relaxed">
            {RT_CYBER_PROJECT.installation.note}
          </p>
          <div className="space-y-3">
            {RT_CYBER_PROJECT.installation.configurableSteps.map((step) => (
              <div
                key={step.label}
                className="rounded-xl border border-white/10 bg-[#080D18]/90 p-4 font-mono text-xs"
              >
                <p className="text-[#00E5FF] mb-1">{step.label}</p>
                <p className="text-[#94A3B8]">{step.placeholder}</p>
              </div>
            ))}
          </div>
        </section>

        {/* G. Learning Outcomes */}
        <section
          id="rtc-outcomes"
          className="glass-card rounded-2xl p-6 sm:p-8 space-y-5 scroll-mt-32"
        >
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="h-5 w-5 text-[#22C55E]" />
            <h3 className="text-xl font-bold text-[#E5E7EB]">G. Learning Outcomes</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {RT_CYBER_PROJECT.learningOutcomes.map((outcome) => (
              <div
                key={outcome}
                className="rounded-xl border border-[#22C55E]/25 bg-[#22C55E]/8 px-4 py-3 flex items-center gap-2.5"
              >
                <CheckCircle2 className="h-4 w-4 text-[#22C55E] shrink-0" />
                <span className="text-sm font-medium text-[#E5E7EB]">{outcome}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
