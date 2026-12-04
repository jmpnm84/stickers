import { useEffect } from 'react';
import { LabelFormat, TranslationSet } from '../types/labels';

interface FormatSelectModalProps {
  isOpen: boolean;
  currentFormat: LabelFormat;
  onSelectFormat: (format: LabelFormat) => void;
  onClose: () => void;
  t: TranslationSet;
}

interface SheetPreviewProps {
  cols: number;
  rows: number;
  isSelected: boolean;
}

function SheetPreview({ cols, rows, isSelected }: SheetPreviewProps) {
  const total = cols * rows;
  return (
    <div
      aria-hidden="true"
      className={`mx-auto aspect-[210/297] w-[116px] rounded border bg-white p-2 shadow-xs transition-colors ${
        isSelected ? 'border-[#004983]/55' : 'border-[#929496]/45'
      }`}
    >
      <div
        className="grid h-full w-full gap-[2px]"
        style={{
          gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
          gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))`,
        }}
      >
        {Array.from({ length: total }, (_, idx) => (
          <div
            key={idx}
            className={`flex flex-col justify-center gap-[2px] rounded-[1px] border px-[2px] ${
              isSelected
                ? 'border-[#004983]/35 bg-[#004983]/8'
                : 'border-[#e6e7e8] bg-[#e6e7e8]/45'
            }`}
          >
            <div className="flex items-center justify-between gap-[2px]">
              <span
                className={`h-[1.5px] w-3/5 rounded-full ${
                  isSelected ? 'bg-[#004983]/60' : 'bg-[#929496]/60'
                }`}
              />
              <span
                className={`h-[1.5px] w-1/5 rounded-full ${
                  isSelected ? 'bg-[#004983]/60' : 'bg-[#929496]/60'
                }`}
              />
            </div>
            <span
              className={`h-[1.5px] w-2/5 rounded-full ${
                isSelected ? 'bg-[#a8c855]' : 'bg-[#929496]/45'
              }`}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export function FormatSelectModal({
  isOpen,
  currentFormat,
  onSelectFormat,
  onClose,
  t,
}: FormatSelectModalProps) {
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

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#171a45]/45 p-4 backdrop-blur-[2px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="format-dialog-title"
    >
      <div className="w-full max-w-[540px] overflow-hidden rounded-xl bg-white shadow-2xl">
        <div className="trigo-gradient-bar h-1 w-full" aria-hidden="true" />
        <div className="p-6">
          <div className="mb-5">
            <h2
              id="format-dialog-title"
              className="text-xl leading-tight font-bold tracking-tight text-[#004983]"
            >
              {t.formatModalTitle}
            </h2>
            <div
              aria-hidden="true"
              className="mt-2 h-[3.5px] w-14 bg-[#a8c855]"
            />
            <p className="mt-2.5 text-sm text-[#59595b]">
              {t.formatModalSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => onSelectFormat('4x12')}
              className={`group flex cursor-pointer flex-col items-center rounded-lg border p-4 text-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#004983] ${
                currentFormat === '4x12'
                  ? 'border-[#004983] bg-[#004983]/5'
                  : 'border-[#929496]/35 bg-white hover:border-[#004983]/70 hover:bg-[#e6e7e8]/45'
              }`}
            >
              <SheetPreview
                cols={4}
                rows={12}
                isSelected={currentFormat === '4x12'}
              />
              <span className="mt-3.5 text-base font-bold text-[#004983]">
                {t.format4x12Title}
              </span>
              <span className="font-mono-tabular mt-0.5 text-xs text-[#59595b]">
                {t.format4x12Desc}
              </span>
            </button>

            <button
              type="button"
              onClick={() => onSelectFormat('3x9')}
              className={`group flex cursor-pointer flex-col items-center rounded-lg border p-4 text-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#004983] ${
                currentFormat === '3x9'
                  ? 'border-[#004983] bg-[#004983]/5'
                  : 'border-[#929496]/35 bg-white hover:border-[#004983]/70 hover:bg-[#e6e7e8]/45'
              }`}
            >
              <SheetPreview
                cols={3}
                rows={9}
                isSelected={currentFormat === '3x9'}
              />
              <span className="mt-3.5 text-base font-bold text-[#004983]">
                {t.format3x9Title}
              </span>
              <span className="font-mono-tabular mt-0.5 text-xs text-[#59595b]">
                {t.format3x9Desc}
              </span>
            </button>
          </div>

          <div className="mt-5 flex justify-end border-t border-[#e6e7e8] pt-4">
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-md border border-[#929496]/45 bg-white px-4 py-2 text-sm font-medium text-[#59595b] whitespace-nowrap transition-colors hover:border-[#004983]/40 hover:bg-[#e6e7e8]/60 hover:text-[#004983]"
            >
              {t.cancel}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
