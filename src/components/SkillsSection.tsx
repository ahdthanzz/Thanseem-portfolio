import React, { useState } from 'react';
import { Monitor, Network, Server, Shield, Terminal, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES, SKILL_LEVEL_META } from '../data/skills';
import { useReveal } from '../hooks/useReveal';
import { SkillCategory, SkillProficiency } from '../types/portfolio';
import { SectionHeading } from './ui/SectionHeading';

const CATEGORY_ICONS: Record<SkillCategory['iconName'], React.ComponentType<{ className?: string }>> = {
  network: Network,
  shield: Shield,
  wrench: Wrench,
  monitor: Monitor,
  terminal: Terminal,
  server: Server,
};

type FilterOption = 'all' | SkillProficiency;

export const SkillsSection: React.FC = () => {
  const { ref, isVisible } = useReveal();
  const [activeFilter, setActiveFilter] = useState<FilterOption>('all');

  const filterButtons: { id: FilterOption; label: string }[] = [
    { id: 'all', label: 'All Skills' },
    { id: 'practical', label: 'Practical Experience' },
    { id: 'familiar', label: 'Familiarity' },
    { id: 'learning', label: 'Currently Learning' },
  ];

  return (
    <section
      id="skills"
      ref={ref}
      className={`py-20 sm:py-24 relative bg-[#0D1424]/45 border-y border-white/5 reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="02 // TECHNICAL SKILLS"
          title="Networking, Linux & Security Foundations"
          description="Transparent breakdown distinguishing hands-on practical experience, academic/lab familiarity, and topics currently under active study—without inflated percentages."
        />

        {/* Proficiency Legend & Interactive Filter */}
        <div className="mb-10 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            {(Object.keys(SKILL_LEVEL_META) as SkillProficiency[]).map((levelKey) => {
              const meta = SKILL_LEVEL_META[levelKey];
              return (
                <div
                  key={levelKey}
                  className="rounded-xl border border-white/10 bg-[#080D18]/75 p-4 flex items-start gap-3"
                >
                  <span
                    className={`mt-1.5 h-2.5 w-2.5 rounded-full shrink-0 ${meta.dotClass}`}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-semibold text-[#E5E7EB]">{meta.label}</p>
                    <p className="text-xs text-[#94A3B8] mt-0.5 leading-relaxed">
                      {meta.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter skills by experience tier"
          >
            <span className="font-mono text-xs text-[#94A3B8] mr-1">Filter tier:</span>
            {filterButtons.map((btn) => {
              const selected = activeFilter === btn.id;
              return (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => setActiveFilter(btn.id)}
                  aria-pressed={selected}
                  className={`px-3.5 py-1.5 rounded-lg font-mono text-xs transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF] ${
                    selected
                      ? 'bg-[#00E5FF]/15 text-[#00E5FF] border border-[#00E5FF]/45 shadow-[0_0_16px_-6px_rgba(0,229,255,0.45)]'
                      : 'bg-[#080D18]/80 text-[#94A3B8] border border-white/10 hover:text-[#E5E7EB] hover:border-white/25'
                  }`}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 6 Skill Category Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category.iconName];
            const filteredItems =
              activeFilter === 'all'
                ? category.items
                : category.items.filter((item) => item.level === activeFilter);

            return (
              <article
                key={category.id}
                className="glass-card-interactive rounded-2xl p-6 flex flex-col"
              >
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#00E5FF]/25 bg-[#080D18] text-[#00E5FF] shrink-0">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold uppercase tracking-wide text-[#E5E7EB]">
                        {category.title}
                      </h3>
                      <p className="text-xs text-[#94A3B8] mt-0.5">{category.subtitle}</p>
                    </div>
                  </div>
                </div>

                {filteredItems.length === 0 ? (
                  <div className="mt-auto rounded-xl border border-dashed border-white/10 bg-[#080D18]/50 p-4 text-center">
                    <p className="font-mono text-xs text-[#94A3B8]">
                      No items in this category match &ldquo;
                      {SKILL_LEVEL_META[activeFilter as SkillProficiency]?.label}&rdquo;.
                    </p>
                  </div>
                ) : (
                  <ul className="space-y-2.5 mt-1">
                    {filteredItems.map((skill) => {
                      const meta = SKILL_LEVEL_META[skill.level];
                      return (
                        <li
                          key={`${category.id}-${skill.name}`}
                          className="flex items-center justify-between gap-2 rounded-xl border border-white/8 bg-[#080D18]/70 px-3.5 py-2.5"
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <span
                              className={`h-1.5 w-1.5 rounded-full shrink-0 ${meta.dotClass}`}
                              aria-hidden="true"
                            />
                            <span className="text-sm font-medium text-[#E5E7EB] truncate">
                              {skill.name}
                            </span>
                          </div>
                          <span
                            className={`shrink-0 px-2.5 py-0.5 rounded-full border font-mono text-[11px] ${meta.badgeClass}`}
                          >
                            {skill.context ?? meta.shortLabel}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
