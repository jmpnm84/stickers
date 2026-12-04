import { Minus, Plus } from 'lucide-react';
import { TranslationSet } from '../types/labels';

interface ZoomBarProps {
  scale: number;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onReset: () => void;
  t: TranslationSet;
}

export function ZoomBar({ scale, onZoomIn, onZoomOut, onReset, t }: ZoomBarProps) {
  return (
    <div
      className="no-print trigo-gradient-navy fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-white shadow-lg"
      role="group"
      aria-label="Zoom"
    >
      <button
        type="button"
        onClick={onZoomOut}
        title={t.zoomOut}
        aria-label={t.zoomOut}
        className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 active:bg-white/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a8c855]"
      >
        <Minus className="h-3.5 w-3.5" aria-hidden="true" />
      </button>

      <span className="font-mono-tabular min-w-[46px] text-center text-xs font-semibold">
        {Math.round(scale * 100)}%
      </span>

      <button
        type="button"
        onClick={onZoomIn}
        title={t.zoomIn}
        aria-label={t.zoomIn}
        className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 active:bg-white/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a8c855]"
      >
        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={onReset}
        title={t.zoomReset}
        className="ml-0.5 h-7 shrink-0 cursor-pointer rounded-md bg-white/15 px-2.5 text-[11px] font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#a8c855] hover:text-[#171a45] active:bg-[#95b546] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a8c855]"
      >
        {t.zoomReset}
      </button>
    </div>
  );
}
