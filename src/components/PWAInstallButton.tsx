import { Download, Share } from 'lucide-react';
import { useState } from 'react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { TranslationSet } from '../types/labels';

interface PWAInstallButtonProps {
  t: TranslationSet;
}

export function PWAInstallButton({ t }: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className="inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-md border border-[#004983]/35 bg-white px-2.5 text-xs font-semibold whitespace-nowrap text-[#004983] transition-colors hover:bg-[#e6e7e8]/65 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#004983]"
      >
        <Download className="h-3.5 w-3.5 text-[#004983]" aria-hidden="true" />
        <span>{t.installApp}</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-md border border-[#004983]/35 bg-white px-2.5 text-xs font-semibold whitespace-nowrap text-[#004983] transition-colors hover:bg-[#e6e7e8]/65 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#004983]"
        >
          <Share className="h-3.5 w-3.5 text-[#004983]" aria-hidden="true" />
          <span>{t.installIOS}</span>
        </button>

        {showIOSGuide && (
          <div
            className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#171a45]/45 p-4 backdrop-blur-[2px]"
            onClick={(e) => {
              if (e.target === e.currentTarget) setShowIOSGuide(false);
            }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="ios-install-title"
          >
            <div className="w-full max-w-sm overflow-hidden rounded-xl bg-white shadow-2xl">
              <div className="trigo-gradient-bar h-1 w-full" aria-hidden="true" />
              <div className="p-6">
                <h3
                  id="ios-install-title"
                  className="text-lg font-bold text-[#004983]"
                >
                  {t.iosTitle}
                </h3>
                <div
                  aria-hidden="true"
                  className="mt-1.5 h-[3px] w-12 bg-[#a8c855]"
                />
                <ol className="mt-3.5 flex flex-col gap-2 text-sm text-[#59595b]">
                  <li>1. {t.iosStep1}</li>
                  <li>2. {t.iosStep2}</li>
                </ol>
                <div className="mt-5 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setShowIOSGuide(false)}
                    className="cursor-pointer rounded-md bg-[#004983] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#003a68]"
                  >
                    {t.close}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
}
