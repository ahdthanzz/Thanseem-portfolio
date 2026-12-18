import React from 'react';
import {
  AlertCircle,
  ExternalLink,
  FileSearch,
  FolderGit2,
  ImageIcon,
  Layers,
  Terminal,
} from 'lucide-react';
import { PORTFOLIO_CONFIG, isConfiguredUrl } from '../config/portfolioConfig';
import { RT_CYBER_PROJECT } from '../data/rtCyber';
import { useReveal } from '../hooks/useReveal';
import { SectionHeading } from './ui/SectionHeading';

interface RtCyberFeaturedSectionProps {
  onOpenDetails: () => void;
  onUnconfiguredRepo: () => void;
}

export const RtCyberFeaturedSection: React.FC<RtCyberFeaturedSectionProps> = ({
  onOpenDetails,
  onUnconfiguredRepo,
}) => {
  const { ref, isVisible } = useReveal();
  const repoUrl = PORTFOLIO_CONFIG.projects.rtCyberGithubUrl;
  const hasRepoUrl = isConfiguredUrl(repoUrl);

  return (
    <section
      id="rt-cyber"
      ref={ref}
      className={`py-20 sm:py-24 relative bg-[#0D1424]/50 border-y border-white/5 reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[420px] w-[620px] rounded-full bg-[#8B5CF6]/8 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="04 // SIGNATURE FEATURED PROJECT"
          title={RT_CYBER_PROJECT.name}
          description="Personal Kali Linux & Bash networking toolkit built to simplify networking inspection, information gathering, and diagnostic workflows."
        />

        <article className="glass-card cyber-glow-border rounded-3xl p-6 sm:p-8 lg:p-10 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Project Details */}
            <div className="lg:col-span-7 space-y-6">
              {/* Badges Row */}
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#00E5FF]/40 bg-[#00E5FF]/12 font-mono text-xs font-semibold text-[#00E5FF]">
                  <Terminal className="h-3.5 w-3.5" />
                  {RT_CYBER_PROJECT.projectType}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#8B5CF6]/40 bg-[#8B5CF6]/12 font-mono text-xs text-[#C4B5FD]">
                  Platform: {RT_CYBER_PROJECT.platform}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-amber-400/35 bg-amber-400/10 font-mono text-xs text-amber-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-300" aria-hidden="true" />
                  {RT_CYBER_PROJECT.status}
                </span>
              </div>

              <div>
                <h3 className="text-2xl sm:text-3xl font-bold text-[#E5E7EB]">
                  {RT_CYBER_PROJECT.name}
                </h3>
                <p className="font-mono text-xs text-[#94A3B8] mt-1">
                  Developer: <span className="text-[#E5E7EB]">{RT_CYBER_PROJECT.developer}</span>
                </p>
              </div>

              <p className="text-base text-[#94A3B8] leading-relaxed">
                {RT_CYBER_PROJECT.overview}
              </p>

              {/* Technologies */}
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[#94A3B8] mb-2.5">
                  Core Technologies
                </p>
                <div className="flex flex-wrap gap-2">
                  {RT_CYBER_PROJECT.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 rounded-lg border border-white/10 bg-[#080D18]/85 font-mono text-xs text-[#E5E7EB]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Source Code Verification Transparency Box */}
              <div className="rounded-xl border border-amber-400/25 bg-amber-400/5 p-4 flex items-start gap-3">
                <AlertCircle className="h-5 w-5 text-amber-300 shrink-0 mt-0.5" />
                <div className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                  <span className="font-semibold text-amber-200">Source Inspection Status: </span>
                  {RT_CYBER_PROJECT.sourceNotice}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <button
                  type="button"
                  onClick={onOpenDetails}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#00E5FF] to-[#8B5CF6] text-[#080D18] font-semibold text-sm shadow-[0_8px_28px_-8px_rgba(0,229,255,0.5)] hover:brightness-110 transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF]"
                >
                  <FileSearch className="h-4 w-4" />
                  <span>View Project Details</span>
                </button>

                {hasRepoUrl ? (
                  <a
                    href={repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[#00E5FF]/35 bg-[#080D18] text-[#E5E7EB] font-medium text-sm hover:border-[#00E5FF] hover:text-[#00E5FF] transition-all"
                  >
                    <FolderGit2 className="h-4 w-4" />
                    <span>GitHub Repository</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={onUnconfiguredRepo}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-white/15 bg-[#080D18]/90 text-[#E5E7EB] font-medium text-sm hover:border-[#00E5FF]/45 hover:text-[#00E5FF] transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF]"
                  >
                    <FolderGit2 className="h-4 w-4 text-[#00E5FF]" />
                    <span>GitHub Repository (Configure URL)</span>
                  </button>
                )}
              </div>
            </div>

            {/* Right Visual: Screenshot Placeholder + Target Scope Summary */}
            <div className="lg:col-span-5 space-y-4">
              {/* Honest Terminal Screenshot Placeholder */}
              <div className="rounded-2xl border border-dashed border-[#00E5FF]/30 bg-[#080D18]/90 overflow-hidden">
                <div className="flex items-center justify-between px-4 py-2.5 bg-[#0D1424] border-b border-white/10">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  </div>
                  <span className="font-mono text-[11px] text-[#94A3B8]">
                    screenshot-placeholder
                  </span>
                </div>
                <div className="p-8 flex flex-col items-center justify-center text-center min-h-[210px]">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#00E5FF]/25 bg-[#0D1424] text-[#00E5FF] mb-3">
                    <ImageIcon className="h-6 w-6" />
                  </div>
                  <p className="font-mono text-xs font-semibold text-[#E5E7EB]">
                    Terminal Screenshot Placeholder
                  </p>
                  <p className="text-xs text-[#94A3B8] mt-1.5 max-w-xs leading-relaxed">
                    No fabricated screenshots shown. Add an actual RT CYBER Kali Linux terminal
                    screenshot to replace this placeholder.
                  </p>
                </div>
              </div>

              {/* Target Scope Overview */}
              <div className="rounded-2xl border border-white/10 bg-[#080D18]/75 p-5">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Layers className="h-4 w-4 text-[#8B5CF6]" />
                    <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#E5E7EB]">
                      Target Inspection Domains
                    </h4>
                  </div>
                  <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-amber-400/10 text-amber-300 border border-amber-400/25">
                    Pending Verification
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {RT_CYBER_PROJECT.potentialFeatures.map((feat) => (
                    <div
                      key={feat.id}
                      className="rounded-lg border border-white/8 bg-[#0D1424]/70 px-2.5 py-2 text-xs text-[#94A3B8]"
                    >
                      {feat.name}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
};
