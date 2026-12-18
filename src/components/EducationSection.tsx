import React from 'react';
import { Award, BookOpen, Calendar, FileBadge, GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION_RECORD, TRAINING_AND_CERTIFICATIONS } from '../data/education';
import { SectionHeading } from './ui/SectionHeading';

export const EducationSection: React.FC = () => {
  return (
    <div className="mb-20">
      <SectionHeading
        eyebrow="06 // EDUCATION & TRAINING"
        title="Academic Foundation & Learning Credentials"
        description="Undergraduate network engineering education alongside ongoing cybersecurity self-study and placeholder slots for verified certificates."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* B.Tech Education Card */}
        <article className="lg:col-span-5 glass-card cyber-glow-border rounded-2xl p-6 sm:p-7 space-y-5">
          <div className="flex items-start justify-between gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#00E5FF]/35 bg-[#00E5FF]/10 text-[#00E5FF]">
              <GraduationCap className="h-6 w-6" />
            </div>
            <span className="px-3 py-1 rounded-full border border-[#22C55E]/35 bg-[#22C55E]/10 font-mono text-xs text-[#22C55E]">
              {EDUCATION_RECORD.status}
            </span>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-[#00E5FF]">
              Undergraduate Degree
            </p>
            <h3 className="text-xl font-bold text-[#E5E7EB] mt-1">
              {EDUCATION_RECORD.degree}
            </h3>
            <p className="text-sm font-medium text-[#E5E7EB]/90 mt-2">
              {EDUCATION_RECORD.institution}
            </p>
          </div>

          <div className="flex flex-wrap gap-4 text-xs text-[#94A3B8] font-mono border-y border-white/10 py-3">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#00E5FF]" />
              {EDUCATION_RECORD.location}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-[#8B5CF6]" />
              {EDUCATION_RECORD.period}
            </span>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-[#94A3B8] mb-2.5">
              Core Academic Focus Areas
            </p>
            <ul className="space-y-2">
              {EDUCATION_RECORD.courseworkFocus.map((topic) => (
                <li key={topic} className="flex items-start gap-2 text-xs sm:text-sm text-[#94A3B8]">
                  <span
                    className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#00E5FF] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{topic}</span>
                </li>
              ))}
            </ul>
          </div>
        </article>

        {/* Training & Certifications Grid */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <Award className="h-5 w-5 text-[#8B5CF6]" />
              <h3 className="text-lg font-bold text-[#E5E7EB]">
                Training &amp; Certifications
              </h3>
            </div>
            <span className="font-mono text-xs text-[#94A3B8]">
              Ongoing learning vs. placeholder credentials
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {TRAINING_AND_CERTIFICATIONS.map((item) => {
              const isOngoing = item.status === 'ongoing';
              return (
                <article
                  key={item.id}
                  className={`rounded-2xl p-5 flex flex-col justify-between ${
                    isOngoing
                      ? 'glass-card border-[#00E5FF]/25'
                      : 'rounded-2xl border border-dashed border-white/20 bg-[#080D18]/70'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      {isOngoing ? (
                        <BookOpen className="h-5 w-5 text-[#00E5FF]" />
                      ) : (
                        <FileBadge className="h-5 w-5 text-[#94A3B8]" />
                      )}
                      <span
                        className={`px-2.5 py-0.5 rounded-full font-mono text-[10px] border ${
                          isOngoing
                            ? 'border-[#00E5FF]/35 bg-[#00E5FF]/10 text-[#00E5FF]'
                            : 'border-white/15 bg-[#0D1424] text-[#94A3B8]'
                        }`}
                      >
                        {isOngoing ? 'Ongoing Learning' : 'Certificate Placeholder'}
                      </span>
                    </div>

                    <div>
                      <h4 className="text-sm font-bold text-[#E5E7EB]">{item.title}</h4>
                      <p className="font-mono text-[11px] text-[#8B5CF6] mt-0.5">
                        {item.provider}
                      </p>
                    </div>

                    <p className="text-xs text-[#94A3B8] leading-relaxed">{item.description}</p>
                  </div>

                  <p className="mt-4 pt-3 border-t border-white/10 font-mono text-[11px] text-[#94A3B8]">
                    {item.credentialPlaceholderNote}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
