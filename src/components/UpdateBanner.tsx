import { CheckCircle2, RefreshCw } from 'lucide-react';
import { UpdateFeedback } from '../hooks/usePWAUpdate';
import { TranslationSet } from '../types/labels';

interface UpdateBannerProps {
  showAvailableBanner: boolean;
  feedback: UpdateFeedback;
  onApplyUpdate: () => void;
  onDismiss: () => void;
  t: TranslationSet;
}

export function UpdateBanner({
  showAvailableBanner,
  feedback,
  onApplyUpdate,
  onDismiss,
  t,
}: UpdateBannerProps) {
  if (showAvailableBanner) {
    return (
      <div
        role="status"
        className="no-print fixed top-14 left-1/2 z-50 flex -translate-x-1/2 items-center gap-3 rounded-lg border border-[#004983]/25 bg-white px-3.5 py-2 shadow-lg"
      >
        <RefreshCw className="h-4 w-4 shrink-0 text-[#004983]" aria-hidden="true" />
        <span className="text-xs font-semibold whitespace-nowrap text-[#171a45]">
          {t.updateAvailable}
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onDismiss}
            className="cursor-pointer rounded px-2 py-1 text-xs font-medium whitespace-nowrap text-[#59595b] transition-colors hover:bg-[#e6e7e8] hover:text-[#171a45]"
          >
            {t.later}
          </button>
          <button
            type="button"
            onClick={onApplyUpdate}
            className="cursor-pointer rounded-md bg-[#004983] px-2.5 py-1 text-xs font-semibold whitespace-nowrap text-white transition-colors hover:bg-[#003a68]"
          >
            {t.updateInstall}
          </button>
        </div>
      </div>
    );
  }

  if (feedback === 'up-to-date') {
    return (
      <div
        role="status"
        className="no-print fixed top-14 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-lg border border-[#a8c855] bg-white px-3.5 py-2 text-xs font-semibold whitespace-nowrap text-[#171a45] shadow-md"
      >
        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#7d9c2f]" aria-hidden="true" />
        <span>{t.updateUpToDate}</span>
      </div>
    );
  }

  return null;
}
