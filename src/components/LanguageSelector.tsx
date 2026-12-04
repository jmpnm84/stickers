import { Check, ChevronDown } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { LANGUAGE_OPTIONS } from '../data/translations';
import { Language } from '../types/labels';
import { FlagIcon } from './FlagIcon';

interface LanguageSelectorProps {
  language: Language;
  onChange: (lang: Language) => void;
  ariaLabel: string;
}

export function LanguageSelector({
  language,
  onChange,
  ariaLabel,
}: LanguageSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const current =
    LANGUAGE_OPTIONS.find((opt) => opt.code === language) ??
    LANGUAGE_OPTIONS[0];

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div ref={containerRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-md border border-[#929496]/40 bg-[#e6e7e8]/75 px-2 text-xs font-semibold text-[#59595b] whitespace-nowrap transition-colors hover:border-[#004983]/40 hover:bg-[#e6e7e8] hover:text-[#004983] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#004983]"
      >
        <FlagIcon code={current.code} />
        <span>{current.label}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 text-[#929496] transition-transform duration-150 ${
            isOpen ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <ul
          role="listbox"
          aria-label={ariaLabel}
          className="absolute right-0 mt-1.5 w-40 overflow-hidden rounded-lg border border-[#929496]/35 bg-white py-1 shadow-lg"
        >
          {LANGUAGE_OPTIONS.map((opt) => {
            const isSelected = opt.code === language;
            return (
              <li key={opt.code} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(opt.code);
                    setIsOpen(false);
                  }}
                  className={`flex w-full cursor-pointer items-center justify-between gap-2 px-3 py-2 text-left text-xs transition-colors ${
                    isSelected
                      ? 'bg-[#004983]/8 font-semibold text-[#004983]'
                      : 'font-medium text-[#59595b] hover:bg-[#e6e7e8]/60'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <FlagIcon code={opt.code} />
                    <span>{opt.name}</span>
                  </span>
                  {isSelected && (
                    <Check
                      className="h-3.5 w-3.5 shrink-0 text-[#004983]"
                      aria-hidden="true"
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
