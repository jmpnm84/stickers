import { AlertTriangle } from 'lucide-react';
import { useEffect } from 'react';
import { TranslationSet } from '../types/labels';

interface HelpModalProps {
  isOpen: boolean;
  onClose: () => void;
  t: TranslationSet;
}

export function HelpModal({ isOpen, onClose, t }: HelpModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const steps = [t.helpStep1, t.helpStep2, t.helpStep3, t.helpStep4];

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#171a45]/45 p-4 backdrop-blur-[2px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="help-dialog-title"
    >
      <div className="max-h-[85vh] w-full max-w-[480px] overflow-y-auto rounded-xl bg-white shadow-2xl">
        <div className="trigo-gradient-bar h-1 w-full" aria-hidden="true" />
        <div className="p-6">
          <div className="mb-5">
            <h2
              id="help-dialog-title"
              className="text-xl leading-tight font-bold tracking-tight text-[#004983]"
            >
              {t.helpTitle}
            </h2>
            <div
              aria-hidden="true"
              className="mt-2 h-[3.5px] w-14 bg-[#a8c855]"
            />
          </div>

          <ol className="mb-5 flex flex-col">
            {steps.map((stepText, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 border-b border-dashed border-[#59595b]/25 py-3 first:pt-0 last:border-b-0 last:pb-0"
              >
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#004983] text-xs font-bold text-white">
                  {idx + 1}
                </span>
                <span className="text-sm leading-relaxed text-[#59595b]">
                  {stepText}
                </span>
              </li>
            ))}
          </ol>

          <div className="flex items-start gap-2.5 rounded-lg border border-[#929496]/35 bg-[#e6e7e8]/65 p-3.5">
            <AlertTriangle
              className="mt-0.5 h-4 w-4 shrink-0 text-[#004983]"
              aria-hidden="true"
            />
            <p className="text-[13px] leading-snug font-semibold text-[#171a45]">
              {t.helpWarning}
            </p>
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-[#e6e7e8] pt-4">
            <img
              src="/trigo-logo-compact.png"
              alt="TRIGO"
              className="h-4 w-auto select-none object-contain opacity-90"
              draggable={false}
            />
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-md bg-[#004983] px-4 py-2 text-sm font-semibold whitespace-nowrap text-white transition-colors hover:bg-[#003a68]"
            >
              {t.close}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
