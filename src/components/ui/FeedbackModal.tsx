import React, { useEffect } from 'react';
import { Info, Settings, X } from 'lucide-react';

export interface ConfigNoticeState {
  isOpen: boolean;
  title: string;
  message: string;
  configKey: string;
  instructions: string;
}

interface FeedbackModalProps {
  notice: ConfigNoticeState | null;
  onClose: () => void;
}

export const FeedbackModal: React.FC<FeedbackModalProps> = ({ notice, onClose }) => {
  useEffect(() => {
    if (!notice?.isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [notice?.isOpen, onClose]);

  if (!notice?.isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#080D18]/80 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="config-notice-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl glass-card border border-[#00E5FF]/30 p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#00E5FF]/30 bg-[#00E5FF]/10 text-[#00E5FF]">
              <Info className="h-5 w-5" />
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-[#00E5FF]">
                Configurable Resource
              </p>
              <h3 id="config-notice-title" className="text-lg font-semibold text-[#E5E7EB]">
                {notice.title}
              </h3>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close notice"
            className="rounded-lg p-1.5 text-[#94A3B8] hover:text-[#E5E7EB] hover:bg-white/5 transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-4 text-sm text-[#94A3B8] leading-relaxed">{notice.message}</p>

        <div className="mt-4 rounded-xl border border-white/10 bg-[#080D18]/90 p-4 font-mono text-xs">
          <div className="flex items-center gap-2 text-[#8B5CF6] mb-2">
            <Settings className="h-3.5 w-3.5" />
            <span>Configuration Target</span>
          </div>
          <code className="block text-[#22C55E] break-all">{notice.configKey}</code>
          <p className="mt-2 text-[#94A3B8] font-sans text-xs leading-relaxed">
            {notice.instructions}
          </p>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-[#00E5FF]/15 border border-[#00E5FF]/40 text-[#00E5FF] text-sm font-medium hover:bg-[#00E5FF]/25 transition-colors cursor-pointer"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
};
