import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { GLOSSARY_TERMS } from '../data/researchData';

interface GlossaryModalProps {
  open: boolean;
  onClose: () => void;
}

export const GlossaryModal: React.FC<GlossaryModalProps> = ({ open, onClose }) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#090D1A]/80 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="glossary-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[85vh] overflow-hidden rounded-xl border border-[#AAB2C5]/20 bg-[#161E38] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#AAB2C5]/15">
          <div>
            <p className="text-xs font-mono text-[#8BE5E5]">Article Reference Vocabulary</p>
            <h2 id="glossary-title" className="text-xl font-bold text-[#F7F8FC]">
              Glossary of Key Scientific Terms
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close glossary"
            className="p-2 rounded-lg border border-[#AAB2C5]/20 text-[#AAB2C5] hover:text-[#F7F8FC] hover:border-[#42D6C5]/50 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-4">
          {GLOSSARY_TERMS.map((item) => (
            <div
              key={item.term}
              className="rounded-lg border border-[#AAB2C5]/12 bg-[#11172B]/80 p-4"
            >
              <h3 className="text-sm font-semibold text-[#42D6C5] mb-1">{item.term}</h3>
              <p className="text-sm text-[#AAB2C5] leading-relaxed">{item.definition}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
