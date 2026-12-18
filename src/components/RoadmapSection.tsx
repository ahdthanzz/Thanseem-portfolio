import React, { useState } from 'react';
import { CheckCircle2, ChevronRight, Compass, Layers, Terminal } from 'lucide-react';
import { ROADMAP_STAGES } from '../data/roadmap';
import { useReveal } from '../hooks/useReveal';
import { RoadmapStageStatus } from '../types/portfolio';
import { EducationSection } from './EducationSection';
import { SectionHeading } from './ui/SectionHeading';

const STATUS_STYLE: Record<
  RoadmapStageStatus,
  { badge: string; dot: string; ring: string }
> = {
  'foundation-active': {
    badge: 'border-[#22C55E]/40 bg-[#22C55E]/12 text-[#22C55E]',
    dot: 'bg-[#22C55E]',
    ring: 'border-[#22C55E]/50',
  },
  'hands-on-practice': {
    badge: 'border-[#00E5FF]/40 bg-[#00E5FF]/12 text-[#00E5FF]',
    dot: 'bg-[#00E5FF]',
    ring: 'border-[#00E5FF]/50',
  },
  'currently-learning': {
    badge: 'border-[#8B5CF6]/45 bg-[#8B5CF6]/15 text-[#C4B5FD]',
    dot: 'bg-[#8B5CF6]',
    ring: 'border-[#8B5CF6]/50',
  },
  upcoming: {
    badge: 'border-white/20 bg-white/5 text-[#94A3B8]',
    dot: 'bg-[#94A3B8]',
    ring: 'border-white/20',
  },
};

export const RoadmapSection: React.FC = () => {
  const { ref, isVisible } = useReveal();
  const [selectedStageId, setSelectedStageId] = useState<string>(ROADMAP_STAGES[0].id);

  const selectedStage =
    ROADMAP_STAGES.find((stage) => stage.id === selectedStageId) ?? ROADMAP_STAGES[0];
  const activeStyle = STATUS_STYLE[selectedStage.status];

  return (
    <section
      id="learning"
      ref={ref}
      className={`py-20 sm:py-24 relative bg-[#0D1424]/45 border-y border-white/5 reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Education & Certifications */}
        <EducationSection />

        {/* Interactive Cybersecurity Learning Roadmap */}
        <SectionHeading
          eyebrow="07 // CYBERSECURITY LEARNING ROADMAP"
          title="Interactive Skill & Learning Progression"
          description="Select any stage along the timeline to inspect topics, tools, and verified current learning status—built in src/data/roadmap.ts for seamless future updates."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Timeline List */}
          <div className="lg:col-span-6 space-y-3 relative">
            {ROADMAP_STAGES.map((stage) => {
              const isSelected = stage.id === selectedStage.id;
              const style = STATUS_STYLE[stage.status];
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setSelectedStageId(stage.id)}
                  aria-current={isSelected ? 'step' : undefined}
                  className={`w-full text-left rounded-2xl p-4 sm:p-5 transition-all flex items-center justify-between gap-4 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF] ${
                    isSelected
                      ? 'glass-card border border-[#00E5FF]/50 shadow-[0_0_24px_-10px_rgba(0,229,255,0.4)]'
                      : 'border border-white/10 bg-[#080D18]/75 hover:border-white/25 hover:bg-[#0D1424]/80'
                  }`}
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border font-mono text-sm font-bold bg-[#0D1424] ${style.ring} text-[#E5E7EB]`}
                    >
                      0{stage.step}
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm sm:text-base font-bold text-[#E5E7EB] truncate">
                        {stage.title}
                      </h3>
                      <span
                        className={`mt-1.5 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border font-mono text-[11px] ${style.badge}`}
                      >
                        <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
                        {stage.statusLabel}
                      </span>
                    </div>
                  </div>
                  <ChevronRight
                    className={`h-5 w-5 shrink-0 transition-transform ${
                      isSelected ? 'text-[#00E5FF] translate-x-0.5' : 'text-[#94A3B8]'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Stage Inspector */}
          <div className="lg:col-span-6 lg:sticky lg:top-24">
            <article className="glass-card cyber-glow-border rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <Compass className="h-5 w-5 text-[#00E5FF]" />
                  <span className="font-mono text-xs uppercase tracking-wider text-[#00E5FF]">
                    Stage 0{selectedStage.step} of 0{ROADMAP_STAGES.length}
                  </span>
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border font-mono text-xs ${activeStyle.badge}`}
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${activeStyle.dot}`} />
                  {selectedStage.statusLabel}
                </span>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-[#E5E7EB]">{selectedStage.title}</h3>
                <p className="mt-2.5 text-sm sm:text-base text-[#94A3B8] leading-relaxed">
                  {selectedStage.summary}
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#080D18]/80 p-5 space-y-3">
                <div className="flex items-center gap-2 font-mono text-xs uppercase text-[#22C55E]">
                  <Layers className="h-4 w-4" />
                  <span>Focus Topics</span>
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedStage.topics.map((topic) => (
                    <li
                      key={topic}
                      className="flex items-start gap-2 text-xs sm:text-sm text-[#E5E7EB]"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[#22C55E] shrink-0 mt-0.5" />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="flex items-center gap-2 font-mono text-xs uppercase text-[#94A3B8] mb-2.5">
                  <Terminal className="h-3.5 w-3.5 text-[#8B5CF6]" />
                  <span>Associated Tools &amp; Concepts</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {selectedStage.toolsOrConcepts.map((tool) => (
                    <span
                      key={tool}
                      className="px-3 py-1 rounded-lg border border-white/10 bg-[#0D1424] font-mono text-xs text-[#E5E7EB]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
};
