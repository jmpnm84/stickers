import { HelpCircle, PencilLine, Printer, RefreshCw } from 'lucide-react';
import { UpdateFeedback } from '../hooks/usePWAUpdate';
import { Language, TranslationSet } from '../types/labels';
import { LanguageSelector } from './LanguageSelector';
import { PWAInstallButton } from './PWAInstallButton';

interface ToolbarProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onOpenHelp: () => void;
  onCheckUpdate: () => void;
  updateAvailable: boolean;
  updateFeedback: UpdateFeedback;
  onOpenFill: () => void;
  onPrint: () => void;
  t: TranslationSet;
}

export function Toolbar({
  language,
  onLanguageChange,
  onOpenHelp,
  onCheckUpdate,
  updateAvailable,
  updateFeedback,
  onOpenFill,
  onPrint,
  t,
}: ToolbarProps) {
  const isChecking = updateFeedback === 'checking';

  return (
    <header className="no-print fixed top-0 right-0 left-0 z-50 flex items-center justify-center border-t-[3px] border-b border-t-[#004983] border-b-[#929496]/30 bg-white/95 px-3 py-2 shadow-xs backdrop-blur-md sm:px-5 md:grid md:grid-cols-[1fr_auto_1fr] md:items-center">
      {/* Official TRIGO primary logo placed strictly in upper-left corner with clear space (never centered) */}
      <div className="hidden items-center justify-start md:flex">
        <img
          src="/trigo-logo.png"
          alt="TRIGO — Global Quality Solutions"
          className="h-7 w-auto select-none object-contain"
          draggable={false}
        />
      </div>

      <div className="flex shrink-0 items-center justify-center gap-2">
        <PWAInstallButton t={t} />

        <button
          type="button"
          onClick={onOpenHelp}
          title={t.helpAria}
          aria-label={t.helpAria}
          className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#929496]/40 bg-[#e6e7e8]/75 text-[#59595b] transition-colors hover:border-[#004983]/40 hover:bg-[#e6e7e8] hover:text-[#004983] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#004983]"
        >
          <HelpCircle className="h-4 w-4" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={onCheckUpdate}
          disabled={isChecking}
          title={
            updateAvailable
              ? t.updateAvailable
              : isChecking
                ? t.updateChecking
                : t.updateCheckAria
          }
          aria-label={
            updateAvailable ? t.updateInstall : t.updateCheckAria
          }
          className={`inline-flex h-8 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full border text-xs font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#004983] ${
            updateAvailable
              ? 'border-[#004983] bg-[#004983] px-2.5 text-white hover:bg-[#003a68]'
              : 'w-8 border-[#929496]/40 bg-[#e6e7e8]/75 text-[#59595b] hover:border-[#004983]/40 hover:bg-[#e6e7e8] hover:text-[#004983]'
          }`}
        >
          <RefreshCw
            className={`h-3.5 w-3.5 ${isChecking ? 'animate-spin' : ''} ${
              updateAvailable ? 'text-[#a8c855]' : ''
            }`}
            aria-hidden="true"
          />
          {updateAvailable && <span>{t.updateInstall}</span>}
        </button>

        <LanguageSelector
          language={language}
          onChange={onLanguageChange}
          ariaLabel={t.langAria}
        />

        <button
          type="button"
          onClick={onOpenFill}
          className="inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-md bg-[#004983] px-3 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#003a68] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#004983]"
        >
          <PencilLine className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t.fill}</span>
        </button>

        <button
          type="button"
          onClick={onPrint}
          className="inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-md bg-[#171a45] px-3 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#0f1233] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171a45]"
        >
          <Printer className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t.print}</span>
        </button>
      </div>

      {/* Right balancing spacer to keep toolbar actions centered on desktop */}
      <div className="hidden md:block" aria-hidden="true" />
    </header>
  );
}
