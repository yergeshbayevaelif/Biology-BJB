import React from 'react';
import { BookOpen } from 'lucide-react';

interface NavbarProps {
  scrollProgress: number;
  activeSectionId: string;
  onOpenGlossary: () => void;
}

const NAV_LINKS = [
  { label: 'Infection', href: '#infection', id: 'infection' },
  { label: 'Organoids', href: '#organoids', id: 'organoids' },
  { label: 'Body Atlas', href: '#body-atlas', id: 'body-atlas' },
  { label: 'Cell Sources', href: '#cell-sources', id: 'cell-sources' },
  { label: 'Check Lab', href: '#check-lab', id: 'check-lab' },
];

export const Navbar: React.FC<NavbarProps> = ({
  scrollProgress,
  activeSectionId,
  onOpenGlossary,
}) => {
  return (
    <header className="fixed top-0 inset-x-0 z-40 bg-[#11172B]/90 backdrop-blur-md border-b border-[#AAB2C5]/15">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Title */}
        <a
          href="#top"
          className="text-base sm:text-lg font-bold tracking-tight text-[#F7F8FC] hover:text-[#42D6C5] transition-colors whitespace-nowrap shrink-0"
        >
          Organoid Atlas
        </a>

        {/* Zone 2: 5 Concise Single-Line Section Links */}
        <nav
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[#AAB2C5]"
          aria-label="Primary website sections"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSectionId === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`relative py-1 transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#F7F8FC] underline decoration-[#42D6C5] decoration-2 underline-offset-8'
                    : 'hover:text-[#F7F8FC] hover:underline hover:decoration-[#AAB2C5]/40 hover:underline-offset-8'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action Button */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenGlossary}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold bg-[#42D6C5] text-[#11172B] hover:bg-[#8BE5E5] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5" />
            Key Terms
          </button>
        </div>
      </div>

      {/* Smooth Reading Progress Indicator */}
      <div className="h-[2px] w-full bg-[#161E38]">
        <div
          className="h-full bg-gradient-to-r from-[#42D6C5] via-[#8BE5E5] to-[#A78BFA] origin-left transition-transform duration-150 ease-out"
          style={{ transform: `scaleX(${Math.max(0.03, scrollProgress)})` }}
          role="progressbar"
          aria-valuenow={Math.round(scrollProgress * 100)}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Page reading progress"
        />
      </div>
    </header>
  );
};
