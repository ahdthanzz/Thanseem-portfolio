import React, { useState } from 'react';
import { ImageIcon, ShieldAlert, Target, Terminal } from 'lucide-react';
import { LAB_ACTIVITIES } from '../data/labs';
import { useReveal } from '../hooks/useReveal';
import { SectionHeading } from './ui/SectionHeading';

export const LabsSection: React.FC = () => {
  const { ref, isVisible } = useReveal();
  const [selectedLabId, setSelectedLabId] = useState<string>(LAB_ACTIVITIES[0].id);

  return (
    <section
      id="labs"
      ref={ref}
      className={`py-20 sm:py-24 relative reveal-section ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="05 // HANDS-ON CYBERSECURITY LABS"
          title="Practical Security Exploration & Lab Activities"
          description="Structured hands-on practice across network scanning, web proxy traffic inspection, enumeration, and Linux command-line workflows."
        />

        {/* Mandatory Authorized Environment Disclaimer */}
        <div className="mb-10 rounded-2xl border border-[#22C55E]/35 bg-[#22C55E]/8 p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#22C55E]/40 bg-[#080D18] text-[#22C55E]">
            <ShieldAlert className="h-5 w-5" />
          </div>
          <div className="space-y-1">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#22C55E]">
              Ethical Practice Scope // Authorized Lab Environments Only
            </p>
            <p className="text-sm text-[#E5E7EB]/90 leading-relaxed">
              All network scanning, web proxy inspection, directory discovery, and vulnerability
              testing activities listed below are performed strictly within authorized local,
              virtualized, or intentionally designed cybersecurity lab environments. No external
              targets or unverified lab results are claimed.
            </p>
          </div>
        </div>

        {/* 7 Lab Activity Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {LAB_ACTIVITIES.map((lab) => {
            const isSelected = selectedLabId === lab.id;
            return (
              <article
                key={lab.id}
                onClick={() => setSelectedLabId(lab.id)}
                className={`glass-card-interactive rounded-2xl p-6 flex flex-col justify-between cursor-pointer ${
                  isSelected ? 'border-[#00E5FF]/50 shadow-[0_0_24px_-10px_rgba(0,229,255,0.35)]' : ''
                }`}
              >
                <div className="space-y-4">
                  {/* Top Header */}
                  <div className="flex items-start justify-between gap-3">
                    <span className="font-mono text-xs font-bold text-[#00E5FF] px-2.5 py-1 rounded-md bg-[#00E5FF]/10 border border-[#00E5FF]/25">
                      LAB {lab.number}
                    </span>
                    <span className="px-2.5 py-1 rounded-full border border-[#8B5CF6]/35 bg-[#8B5CF6]/12 font-mono text-[11px] text-[#C4B5FD]">
                      {lab.tool}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-[#E5E7EB]">{lab.title}</h3>
                    <p className="mt-2 text-sm text-[#94A3B8] leading-relaxed">
                      {lab.explanation}
                    </p>
                  </div>

                  {/* Learning Objective */}
                  <div className="rounded-xl border border-white/10 bg-[#080D18]/75 p-3.5 space-y-1">
                    <div className="flex items-center gap-1.5 font-mono text-[11px] text-[#22C55E]">
                      <Target className="h-3.5 w-3.5" />
                      <span>LEARNING OBJECTIVE</span>
                    </div>
                    <p className="text-xs text-[#E5E7EB]/90 leading-relaxed">
                      {lab.learningObjective}
                    </p>
                  </div>

                  {/* Terminal Syntax Component */}
                  {lab.sampleSyntax && (
                    <div className="rounded-xl border border-white/10 bg-[#080D18] p-3 font-mono text-[11px]">
                      <div className="flex items-center gap-1.5 text-[#94A3B8] mb-1">
                        <Terminal className="h-3 w-3 text-[#00E5FF]" />
                        <span>Lab Command Reference</span>
                      </div>
                      <code className="text-[#00E5FF] break-all">{lab.sampleSyntax}</code>
                    </div>
                  )}
                </div>

                {/* Screenshot Placeholder Footer */}
                <div className="mt-5 pt-4 border-t border-white/10 space-y-2.5">
                  <div className="rounded-xl border border-dashed border-white/20 bg-[#080D18]/65 p-3.5 flex items-center gap-3">
                    <ImageIcon className="h-5 w-5 text-[#94A3B8] shrink-0" />
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] text-[#E5E7EB] truncate">
                        {lab.screenshotPlaceholderLabel}
                      </p>
                      <p className="text-[11px] text-[#94A3B8]">
                        Attach real lab capture when available
                      </p>
                    </div>
                  </div>
                  <p className="font-mono text-[11px] text-[#22C55E]">{lab.environmentNote}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
