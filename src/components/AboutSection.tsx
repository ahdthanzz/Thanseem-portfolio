import React from 'react';
import { BookOpen, Cpu, GraduationCap, Shield, Terminal } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';
import { SectionHeading } from './ui/SectionHeading';

const FOCUS_PILLARS = [
  {
    icon: GraduationCap,
    title: 'Network Technology Undergraduate',
    description:
      'Pursuing a B.Tech in Network Technology (2023–2027) at the University of Vocational Technology, building structured foundations across TCP/IP, subnetting, routing, and network services.',
    accent: 'text-[#00E5FF]',
    border: 'border-[#00E5FF]/20',
  },
  {
    icon: Terminal,
    title: 'Linux, Kali & Bash Tooling',
    description:
      'Practicing daily command-line operations in Linux and Kali Linux, writing Bash scripts to automate routine network checks and build personal utilities such as RT CYBER.',
    accent: 'text-[#22C55E]',
    border: 'border-[#22C55E]/20',
  },
  {
    icon: Shield,
    title: 'Cybersecurity & Authorized Labs',
    description:
      'Exploring ethical hacking fundamentals, reconnaissance, web traffic analysis, and OWASP Top 10 concepts strictly inside authorized lab environments.',
    accent: 'text-[#C4B5FD]',
    border: 'border-[#8B5CF6]/25',
  },
  {
    icon: BookOpen,
    title: 'Continuous Technical Learning',
    description:
      'Focused on bridging network administration with practical security awareness through ongoing study, documented labs, and reproducible scripting.',
    accent: 'text-[#00E5FF]',
    border: 'border-[#00E5FF]/20',
  },
];

export const AboutSection: React.FC = () => {
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="about"
      ref={ref}
      className={`py-20 sm:py-24 relative reveal-section ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="01 // ABOUT ME"
          title="Connecting Network Fundamentals with Practical Security"
          description="Undergraduate network technologist focused on understanding how systems communicate, operate, and stay resilient."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Narrative Card */}
          <div className="lg:col-span-6 glass-card rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#00E5FF]/30 bg-[#00E5FF]/10 text-[#00E5FF]">
                <Cpu className="h-5 w-5" />
              </div>
              <div>
                <p className="font-mono text-xs text-[#00E5FF]">$ whoami --profile</p>
                <h3 className="text-xl font-bold text-[#E5E7EB]">Thanseem Ahamed</h3>
              </div>
            </div>

            <div className="space-y-4 text-[#94A3B8] text-sm sm:text-base leading-relaxed">
              <p>
                I am a <span className="text-[#E5E7EB] font-medium">Network Technology undergraduate</span>{' '}
                with a strong focus on cybersecurity, ethical hacking fundamentals, and Linux system
                operations. My academic journey gives me grounding in networking protocols, routing,
                and enterprise services, which I actively pair with hands-on security exploration.
              </p>
              <p>
                Using <span className="text-[#E5E7EB] font-medium">Linux and Kali Linux</span>, I
                practice command-line diagnostics, explore network and web reconnaissance tools in
                authorized lab environments, and build Bash scripts to sharpen my practical
                troubleshooting workflow.
              </p>
            </div>

            {/* Required verbatim statement */}
            <blockquote className="rounded-xl border border-[#00E5FF]/30 bg-[#080D18]/85 p-5 relative overflow-hidden">
              <div
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-[#00E5FF] via-[#8B5CF6] to-[#22C55E]"
              />
              <p className="font-mono text-xs text-[#22C55E] mb-2">
                // CORE STATEMENT
              </p>
              <p className="text-sm sm:text-base font-medium text-[#E5E7EB] leading-relaxed">
                &ldquo;I develop practical Linux-based networking tools and explore network security
                through hands-on projects, scripting and cybersecurity labs.&rdquo;
              </p>
            </blockquote>

            <div className="flex flex-wrap gap-2 pt-1">
              {[
                'Networking Fundamentals',
                'Kali Linux',
                'Bash Scripting',
                'Hands-On Labs',
                'Continuous Learning',
              ].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full border border-white/10 bg-[#0D1424] font-mono text-xs text-[#94A3B8]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Right 4 Pillars */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {FOCUS_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article
                  key={pillar.title}
                  className={`glass-card-interactive rounded-2xl p-5 border ${pillar.border} flex flex-col justify-between`}
                >
                  <div>
                    <div
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#080D18] border border-white/10 ${pillar.accent} mb-4`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-base font-semibold text-[#E5E7EB] mb-2">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-[#94A3B8] leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
