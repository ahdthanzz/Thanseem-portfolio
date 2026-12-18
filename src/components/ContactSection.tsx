import React, { useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  FolderGit2,
  Linkedin,
  Mail,
  Send,
  Terminal,
} from 'lucide-react';
import { PORTFOLIO_CONFIG, isConfiguredUrl } from '../config/portfolioConfig';
import { useReveal } from '../hooks/useReveal';
import { SectionHeading } from './ui/SectionHeading';

interface ContactSectionProps {
  onUnconfiguredProfile: (platform: 'GitHub' | 'LinkedIn') => void;
}

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onUnconfiguredProfile }) => {
  const { ref, isVisible } = useReveal();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedDraft, setSubmittedDraft] = useState<{
    mailtoHref: string;
    summary: string;
    plainText: string;
  } | null>(null);
  const [submitState, setSubmitState] = useState<'idle' | 'submitting' | 'sent' | 'error'>('idle');
  const [submitErrorMsg, setSubmitErrorMsg] = useState('');

  const hasGithub = isConfiguredUrl(PORTFOLIO_CONFIG.contact.githubUrl);
  const hasLinkedin = isConfiguredUrl(PORTFOLIO_CONFIG.contact.linkedinUrl);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_CONFIG.contact.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!values.name.trim() || values.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!values.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = 'Please provide a valid email address.';
    }
    if (!values.subject.trim() || values.subject.trim().length < 3) {
      nextErrors.subject = 'Please add a short subject (at least 3 characters).';
    }
    if (!values.message.trim() || values.message.trim().length < 10) {
      nextErrors.message = 'Please write a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    setSubmittedDraft(null);
    setSubmitErrorMsg('');

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const endpoint = PORTFOLIO_CONFIG.contact.formEndpoint.trim();
    if (endpoint.length > 0) {
      try {
        setSubmitState('submitting');
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(values),
        });
        if (!res.ok) throw new Error('Failed to submit form endpoint');
        setSubmitState('sent');
        setValues({ name: '', email: '', subject: '', message: '' });
        return;
      } catch {
        setSubmitState('error');
        setSubmitErrorMsg(
          'Could not reach configured form endpoint. You can still send directly via your email client below.'
        );
      }
    }

    const subjectEncoded = encodeURIComponent(`[Portfolio Contact] ${values.subject.trim()}`);
    const bodyText = `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`;
    const bodyEncoded = encodeURIComponent(bodyText);
    const mailtoHref = `mailto:${PORTFOLIO_CONFIG.contact.email}?subject=${subjectEncoded}&body=${bodyEncoded}`;

    setSubmittedDraft({
      mailtoHref,
      summary: `To: ${PORTFOLIO_CONFIG.contact.email} | From: ${values.name.trim()} (${values.email.trim()})`,
      plainText: `Subject: [Portfolio Contact] ${values.subject.trim()}\n${bodyText}`,
    });
    setCopiedDraft(false);
    setSubmitState('sent');
  };

  return (
    <section
      id="contact"
      ref={ref}
      className={`py-20 sm:py-24 relative reveal-section ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="08 // CONTACT"
          title="Get In Touch"
          description="Open to networking conversations, internship opportunities, technical feedback, and cybersecurity learning collaborations."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Terminal Message & Direct Channels */}
          <div className="lg:col-span-5 space-y-5">
            <div className="glass-card rounded-2xl p-6 space-y-4">
              <div className="flex items-center gap-2 font-mono text-xs text-[#22C55E]">
                <Terminal className="h-4 w-4" />
                <span>{PORTFOLIO_CONFIG.owner.terminalPrompt} ./connect.sh</span>
              </div>
              <p className="font-mono text-xs sm:text-sm text-[#E5E7EB] leading-relaxed bg-[#080D18]/85 rounded-xl p-4 border border-white/10">
                <span className="text-[#00E5FF]">[INFO]</span> Direct communication channel open.
                <br />
                <span className="text-[#8B5CF6]">[FOCUS]</span> Networking · Linux · Cybersecurity
                Labs · RT CYBER Feedback
                <br />
                <span className="text-[#22C55E]">[READY]</span> Expect thoughtful responses via email.
              </p>
            </div>

            {/* Email Card */}
            <div className="glass-card rounded-2xl p-5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#00E5FF]/30 bg-[#00E5FF]/10 text-[#00E5FF]">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-xs text-[#94A3B8]">DIRECT EMAIL</p>
                  <a
                    href={`mailto:${PORTFOLIO_CONFIG.contact.email}`}
                    className="text-sm font-semibold text-[#E5E7EB] hover:text-[#00E5FF] transition-colors break-all"
                  >
                    {PORTFOLIO_CONFIG.contact.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-white/15 bg-[#080D18] text-xs font-mono text-[#E5E7EB] hover:border-[#00E5FF]/50 hover:text-[#00E5FF] transition-colors cursor-pointer"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#22C55E]" />
                    <span className="text-[#22C55E]">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* Configurable Social Profiles */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {hasLinkedin ? (
                <a
                  href={PORTFOLIO_CONFIG.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card-interactive rounded-2xl p-4 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3">
                    <Linkedin className="h-5 w-5 text-[#00E5FF]" />
                    <div>
                      <p className="text-sm font-semibold text-[#E5E7EB]">LinkedIn</p>
                      <p className="font-mono text-[11px] text-[#94A3B8]">View Profile</p>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 text-[#94A3B8]" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => onUnconfiguredProfile('LinkedIn')}
                  className="glass-card-interactive rounded-2xl p-4 flex items-center justify-between gap-3 text-left cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <Linkedin className="h-5 w-5 text-[#00E5FF]" />
                    <div>
                      <p className="text-sm font-semibold text-[#E5E7EB]">LinkedIn</p>
                      <p className="font-mono text-[11px] text-[#94A3B8]">Configurable URL</p>
                    </div>
                  </div>
                </button>
              )}

              {hasGithub ? (
                <a
                  href={PORTFOLIO_CONFIG.contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card-interactive rounded-2xl p-4 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3">
                    <FolderGit2 className="h-5 w-5 text-[#C4B5FD]" />
                    <div>
                      <p className="text-sm font-semibold text-[#E5E7EB]">GitHub</p>
                      <p className="font-mono text-[11px] text-[#94A3B8]">View Profile</p>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 text-[#94A3B8]" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => onUnconfiguredProfile('GitHub')}
                  className="glass-card-interactive rounded-2xl p-4 flex items-center justify-between gap-3 text-left cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <FolderGit2 className="h-5 w-5 text-[#C4B5FD]" />
                    <div>
                      <p className="text-sm font-semibold text-[#E5E7EB]">GitHub</p>
                      <p className="font-mono text-[11px] text-[#94A3B8]">Configurable URL</p>
                    </div>
                  </div>
                </button>
              )}
            </div>
          </div>

          {/* Right Contact Form */}
          <div className="lg:col-span-7 glass-card cyber-glow-border rounded-2xl p-6 sm:p-8">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-[#E5E7EB] mb-1.5">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={values.name}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, name: e.target.value }));
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    placeholder="Enter your name"
                    className="w-full rounded-xl border border-white/15 bg-[#080D18]/90 px-4 py-3 text-sm text-[#E5E7EB] placeholder:text-[#94A3B8]/60 focus:border-[#00E5FF] focus:outline-none focus:ring-2 focus:ring-[#00E5FF]/25 transition-all"
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="mt-1.5 text-xs text-rose-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-[#E5E7EB] mb-1.5">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={values.email}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, email: e.target.value }));
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-white/15 bg-[#080D18]/90 px-4 py-3 text-sm text-[#E5E7EB] placeholder:text-[#94A3B8]/60 focus:border-[#00E5FF] focus:outline-none focus:ring-2 focus:ring-[#00E5FF]/25 transition-all"
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="mt-1.5 text-xs text-rose-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-sm font-medium text-[#E5E7EB] mb-1.5">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={values.subject}
                  onChange={(e) => {
                    setValues((prev) => ({ ...prev, subject: e.target.value }));
                    if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }));
                  }}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  placeholder="Internship inquiry, RT CYBER feedback, or networking question"
                  className="w-full rounded-xl border border-white/15 bg-[#080D18]/90 px-4 py-3 text-sm text-[#E5E7EB] placeholder:text-[#94A3B8]/60 focus:border-[#00E5FF] focus:outline-none focus:ring-2 focus:ring-[#00E5FF]/25 transition-all"
                />
                {errors.subject && (
                  <p id="contact-subject-error" className="mt-1.5 text-xs text-rose-400">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-[#E5E7EB] mb-1.5">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={values.message}
                  onChange={(e) => {
                    setValues((prev) => ({ ...prev, message: e.target.value }));
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  placeholder="Write your message here..."
                  className="w-full rounded-xl border border-white/15 bg-[#080D18]/90 px-4 py-3 text-sm text-[#E5E7EB] placeholder:text-[#94A3B8]/60 focus:border-[#00E5FF] focus:outline-none focus:ring-2 focus:ring-[#00E5FF]/25 transition-all resize-y"
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-1.5 text-xs text-rose-400">
                    {errors.message}
                  </p>
                )}
              </div>

              {submitErrorMsg && (
                <p className="text-xs text-amber-300 bg-amber-400/10 border border-amber-400/30 rounded-xl p-3">
                  {submitErrorMsg}
                </p>
              )}

              {submitState === 'sent' && (
                <div className="rounded-xl border border-[#22C55E]/35 bg-[#22C55E]/10 p-4 space-y-2.5">
                  <p className="font-mono text-xs font-semibold text-[#22C55E]">
                    ✓ Validation Passed — Message Ready
                  </p>
                  {submittedDraft ? (
                    <>
                      <p className="text-xs text-[#E5E7EB]/90 leading-relaxed">
                        {submittedDraft.summary}. Click below to open your email client with the
                        pre-filled message (or attach a form endpoint in{' '}
                        <code className="text-[#00E5FF]">src/config/portfolioConfig.ts</code>).
                      </p>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <a
                          href={submittedDraft.mailtoHref}
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#22C55E] text-[#080D18] text-xs font-semibold hover:brightness-110 transition-all"
                        >
                          <Mail className="h-3.5 w-3.5" />
                          <span>Open in Email Client</span>
                        </a>
                        <button
                          type="button"
                          onClick={async () => {
                            try {
                              await navigator.clipboard.writeText(submittedDraft.plainText);
                              setCopiedDraft(true);
                              window.setTimeout(() => setCopiedDraft(false), 2200);
                            } catch {
                              setCopiedDraft(false);
                            }
                          }}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-white/15 bg-[#080D18] text-xs font-mono text-[#E5E7EB] hover:border-[#00E5FF]/50 hover:text-[#00E5FF] transition-colors cursor-pointer"
                        >
                          {copiedDraft ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[#22C55E]" />
                              <span className="text-[#22C55E]">Draft Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              <span>Copy Draft Text</span>
                            </>
                          )}
                        </button>
                      </div>
                    </>
                  ) : (
                    <p className="text-xs text-[#E5E7EB]/90">
                      Your message has been submitted successfully.
                    </p>
                  )}
                </div>
              )}

              <button
                type="submit"
                disabled={submitState === 'submitting'}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#00E5FF] to-[#8B5CF6] text-[#080D18] font-semibold text-sm shadow-[0_8px_28px_-8px_rgba(0,229,255,0.5)] hover:brightness-110 disabled:opacity-60 transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF]"
              >
                <Send className="h-4 w-4" />
                <span>{submitState === 'submitting' ? 'Preparing...' : 'Prepare & Send Message'}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
