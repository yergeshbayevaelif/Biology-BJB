import React, { useState } from 'react';
import { CELL_SOURCE_GROUPS } from '../data/researchData';

type SourceFilter = 'all' | 'adult' | 'stem' | 'both';

export const CellSourceMatrix: React.FC = () => {
  const [activePath, setActivePath] = useState<SourceFilter>('all');

  const visibleGroups =
    activePath === 'all'
      ? CELL_SOURCE_GROUPS
      : CELL_SOURCE_GROUPS.filter((g) => g.id === activePath);

  return (
    <div className="space-y-6">
      {/* Interactive Two-Path Selector Bar */}
      <div className="rounded-xl border border-[#AAB2C5]/15 bg-[#161E38]/80 p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#AAB2C5]/12 pb-4 mb-6">
          <div>
            <p className="text-xs font-mono text-[#8BE5E5] mb-1">
              Interactive Cell Origin Pathways
            </p>
            <h3 className="text-lg font-semibold text-[#F7F8FC]">
              Filter Organoids by Starting Cell Source
            </h3>
          </div>

          <div
            className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#11172B] border border-[#AAB2C5]/15"
            role="tablist"
            aria-label="Filter organoid cell sources"
          >
            {[
              { id: 'all', label: 'All Pathways (9)' },
              { id: 'adult', label: 'Adult Cells (1)' },
              { id: 'stem', label: 'Stem Cells (4)' },
              { id: 'both', label: 'Both Sources (4)' },
            ].map((tab) => {
              const active = activePath === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActivePath(tab.id as SourceFilter)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#42D6C5] text-[#11172B] font-semibold'
                      : 'text-[#AAB2C5] hover:text-[#F7F8FC]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Visual Dual-Pathway Diagram */}
        <div className="rounded-lg border border-[#AAB2C5]/12 bg-[#11172B]/85 p-5 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
            {/* Path 1: Adult Cells */}
            <div
              onClick={() => setActivePath(activePath === 'adult' ? 'all' : 'adult')}
              className={`rounded-lg border p-4 transition-colors cursor-pointer ${
                activePath === 'adult' || activePath === 'all'
                  ? 'border-[#A78BFA]/55 bg-[#292044]/45'
                  : 'border-[#AAB2C5]/10 bg-[#161E38]/40 opacity-50'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono text-[#A78BFA]">Pathway A</span>
                <span className="text-xs font-mono tabular-nums text-[#AAB2C5]">1 Organ</span>
              </div>
              <h4 className="text-base font-semibold text-[#F7F8FC] mb-2">Adult Cells Only</h4>
              <p className="text-xs text-[#AAB2C5] leading-relaxed mb-4">
                Mature tissue cells providing insight into how SARS-CoV-2 affects adult tissue.
              </p>
              <div className="border-t border-[#AAB2C5]/12 pt-3 text-sm font-medium text-[#F7F8FC]">
                Tonsils
              </div>
            </div>

            {/* Path 2: Dual Source Convergence */}
            <div
              onClick={() => setActivePath(activePath === 'both' ? 'all' : 'both')}
              className={`rounded-lg border p-4 transition-colors cursor-pointer ${
                activePath === 'both' || activePath === 'all'
                  ? 'border-[#8BE5E5]/55 bg-[#192848]/70'
                  : 'border-[#AAB2C5]/10 bg-[#161E38]/40 opacity-50'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono text-[#8BE5E5]">Pathway A + B</span>
                <span className="text-xs font-mono tabular-nums text-[#AAB2C5]">4 Organs</span>
              </div>
              <h4 className="text-base font-semibold text-[#F7F8FC] mb-2">
                Both Stem & Adult Cells
              </h4>
              <p className="text-xs text-[#AAB2C5] leading-relaxed mb-4">
                Studied across both developmental speed and mature tissue behavior.
              </p>
              <div className="border-t border-[#AAB2C5]/12 pt-3 text-sm font-medium text-[#F7F8FC]">
                Lungs · Intestines · Liver · Retina
              </div>
            </div>

            {/* Path 3: Stem Cells */}
            <div
              onClick={() => setActivePath(activePath === 'stem' ? 'all' : 'stem')}
              className={`rounded-lg border p-4 transition-colors cursor-pointer ${
                activePath === 'stem' || activePath === 'all'
                  ? 'border-[#42D6C5]/55 bg-[#13293D]/65'
                  : 'border-[#AAB2C5]/10 bg-[#161E38]/40 opacity-50'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono text-[#42D6C5]">Pathway B</span>
                <span className="text-xs font-mono tabular-nums text-[#AAB2C5]">4 Organs</span>
              </div>
              <h4 className="text-base font-semibold text-[#F7F8FC] mb-2">Stem Cells Only</h4>
              <p className="text-xs text-[#AAB2C5] leading-relaxed mb-4">
                Rapidly growing cells that can specialize, resembling early developmental stages.
              </p>
              <div className="border-t border-[#AAB2C5]/12 pt-3 text-sm font-medium text-[#F7F8FC]">
                Capillaries · Heart · Brain · Kidneys
              </div>
            </div>
          </div>
        </div>

        {/* Comparison Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#AAB2C5]/20 text-xs font-mono text-[#8BE5E5]">
                <th className="py-3 pr-4 font-medium">Cell Source Category</th>
                <th className="py-3 px-4 font-medium">Organoid Models Created</th>
                <th className="py-3 pl-4 font-medium">Scientific Significance in Review</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#AAB2C5]/12 text-sm">
              {visibleGroups.map((group) => (
                <tr key={group.id} className="align-top">
                  <td className="py-4 pr-4 font-semibold text-[#F7F8FC] whitespace-nowrap">
                    <div>{group.title}</div>
                    <div className="text-xs font-normal text-[#AAB2C5] mt-0.5">
                      {group.subtitle}
                    </div>
                  </td>
                  <td className="py-4 px-4 text-[#F7F8FC]">
                    <span className="font-medium">{group.organs.join(', ')}</span>
                  </td>
                  <td className="py-4 pl-4 text-[#AAB2C5] leading-relaxed max-w-md">
                    {group.scientificRationale}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Explanatory Note on Why Both Cell Sources Matter */}
      <div className="rounded-xl border border-[#A78BFA]/25 bg-[#292044]/40 p-5">
        <p className="text-sm text-[#F7F8FC] leading-relaxed">
          <strong className="text-[#8BE5E5] font-semibold">
            Why using both cell sources matters:
          </strong>{' '}
          Stem-cell organoids grow and develop very fast, but they often behave like the cells of a
          baby (an early developmental stage). Studying organoids made from adult cells as well
          allowed scientists to learn how SARS-CoV-2 affects mature adult tissues.
        </p>
      </div>
    </div>
  );
};
