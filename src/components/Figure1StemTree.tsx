import React, { useState } from 'react';
import { Check, RotateCcw, X } from 'lucide-react';
import { FIGURE_1_ORGANOIDS, Figure1Item } from '../data/researchData';

export const Figure1StemTree: React.FC = () => {
  const [selectedIds, setSelectedIds] = useState<string[]>(['lung', 'intestinal']);
  const [activeInspection, setActiveInspection] = useState<Figure1Item>(FIGURE_1_ORGANOIDS[6]);

  const toggleOrganoid = (item: Figure1Item) => {
    setActiveInspection(item);
    setSelectedIds((prev) =>
      prev.includes(item.id) ? prev.filter((id) => id !== item.id) : [...prev, item.id]
    );
  };

  const correctTotal = FIGURE_1_ORGANOIDS.filter((o) => o.usedInCovidReview).length;
  const correctlySelected = selectedIds.filter((id) =>
    FIGURE_1_ORGANOIDS.find((o) => o.id === id)?.usedInCovidReview
  ).length;
  const falsePositives = selectedIds.filter(
    (id) => !FIGURE_1_ORGANOIDS.find((o) => o.id === id)?.usedInCovidReview
  ).length;

  const revealAllReviewed = () => {
    setSelectedIds(FIGURE_1_ORGANOIDS.filter((o) => o.usedInCovidReview).map((o) => o.id));
  };

  return (
    <div className="rounded-xl border border-[#AAB2C5]/15 bg-[#161E38]/80 p-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#AAB2C5]/12 pb-4">
        <div>
          <p className="text-xs font-mono text-[#8BE5E5] mb-1">
            Interactive Activity · Based on Figure 1 of the Article
          </p>
          <h3 className="text-xl font-semibold text-[#F7F8FC]">
            Organoids That Form from Human Stem Cells
          </h3>
          <p className="text-sm text-[#AAB2C5] mt-1">
            Select the stem-cell organoids below that were used in the reviewed COVID-19 research.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={revealAllReviewed}
            className="px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#42D6C5] text-[#11172B] hover:bg-[#8BE5E5] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Show Reviewed Set
          </button>
          <button
            type="button"
            onClick={() => setSelectedIds([])}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border border-[#AAB2C5]/20 text-[#AAB2C5] hover:text-[#F7F8FC] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Clear
          </button>
        </div>
      </div>

      {/* Stem Cell Origin Root */}
      <div className="flex flex-col items-center">
        <div className="rounded-lg border border-[#42D6C5]/45 bg-[#11172B] px-5 py-3 text-center">
          <p className="text-xs font-mono text-[#42D6C5]">Origin Cell</p>
          <p className="text-sm font-semibold text-[#F7F8FC]">Human Stem Cell</p>
        </div>
        <div className="h-6 w-px bg-[#AAB2C5]/30" aria-hidden="true" />
        <div className="w-full max-w-4xl h-px bg-[#AAB2C5]/25 hidden sm:block" aria-hidden="true" />
      </div>

      {/* 9 Branching Organoids from Figure 1 */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-9 gap-2.5">
        {FIGURE_1_ORGANOIDS.map((item) => {
          const isPicked = selectedIds.includes(item.id);
          const isRight = item.usedInCovidReview;

          let cardClass =
            'border-[#AAB2C5]/15 bg-[#11172B]/70 hover:border-[#AAB2C5]/40 text-[#F7F8FC]';
          if (isPicked && isRight) {
            cardClass = 'border-[#42D6C5] bg-[#13323B] text-[#F7F8FC]';
          } else if (isPicked && !isRight) {
            cardClass = 'border-[#F87171]/80 bg-[#3B1824] text-[#F7F8FC]';
          }

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => toggleOrganoid(item)}
              className={`rounded-lg border p-3 text-left flex flex-col justify-between gap-3 transition-colors cursor-pointer ${cardClass}`}
            >
              <div className="flex items-center justify-between gap-1">
                {/* Distinct stylized organoid glyph */}
                <svg viewBox="0 0 36 36" className="w-8 h-8 shrink-0" aria-hidden="true">
                  <circle
                    cx="18"
                    cy="18"
                    r="14"
                    fill={isPicked && !isRight ? '#7F1D1D' : '#292044'}
                    stroke={
                      isPicked
                        ? isRight
                          ? '#42D6C5'
                          : '#F87171'
                        : '#8BE5E5'
                    }
                    strokeOpacity={isPicked ? 1 : 0.4}
                    strokeWidth="1.5"
                  />
                  <circle
                    cx="18"
                    cy="18"
                    r="6"
                    fill="none"
                    stroke={isPicked ? '#F7F8FC' : '#A78BFA'}
                    strokeOpacity="0.65"
                    strokeWidth="1.2"
                  />
                </svg>

                {isPicked && (
                  <span
                    className={`inline-flex items-center justify-center w-5 h-5 rounded-full ${
                      isRight
                        ? 'bg-[#42D6C5] text-[#11172B]'
                        : 'bg-[#F87171] text-[#11172B]'
                    }`}
                  >
                    {isRight ? <Check className="w-3 h-3" /> : <X className="w-3 h-3" />}
                  </span>
                )}
              </div>

              <span className="text-xs font-medium leading-snug">{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Live Verification Feedback */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center border-t border-[#AAB2C5]/12 pt-4">
        <div className="lg:col-span-4 flex flex-wrap items-center gap-4 text-xs font-mono tabular-nums">
          <span className="text-[#42D6C5]">
            Identified: {correctlySelected} / {correctTotal}
          </span>
          {falsePositives > 0 && (
            <span className="text-[#FCA5A5]">Not in review: {falsePositives}</span>
          )}
        </div>

        <div className="lg:col-span-8 rounded-lg border border-[#AAB2C5]/15 bg-[#11172B]/80 px-4 py-3 text-sm">
          <span className="font-semibold text-[#8BE5E5] mr-2">{activeInspection.label}:</span>
          <span className="text-[#AAB2C5]">{activeInspection.explanation}</span>
        </div>
      </div>
    </div>
  );
};
