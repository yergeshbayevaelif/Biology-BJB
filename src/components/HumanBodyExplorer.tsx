import React, { useState } from 'react';
import { STUDIED_ORGANS, OrganInfo } from '../data/researchData';

type AtlasFilter = 'all' | 'medicine' | 'vaccine' | 'multimodel';

export const HumanBodyExplorer: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('lungs');
  const [filter, setFilter] = useState<AtlasFilter>('all');

  const matchesFilter = (organ: OrganInfo, f: AtlasFilter) => {
    if (f === 'all') return true;
    if (f === 'medicine') return organ.usedForMedicineVaccine;
    if (f === 'vaccine') return Boolean(organ.usedForVaccineTest);
    if (f === 'multimodel') return Boolean(organ.multiModelCount);
    return true;
  };

  const handleFilterChange = (nextFilter: AtlasFilter) => {
    setFilter(nextFilter);
    const current = STUDIED_ORGANS.find((o) => o.id === selectedId);
    if (!current || !matchesFilter(current, nextFilter)) {
      const firstMatch = STUDIED_ORGANS.find((o) => matchesFilter(o, nextFilter));
      if (firstMatch) setSelectedId(firstMatch.id);
    }
  };

  const selectedOrgan: OrganInfo =
    STUDIED_ORGANS.find((o) => o.id === selectedId) || STUDIED_ORGANS[0];

  return (
    <div className="rounded-xl border border-[#AAB2C5]/15 bg-[#161E38]/80 overflow-hidden">
      {/* Interactive Atlas Filter Toolbar */}
      <div className="border-b border-[#AAB2C5]/12 px-6 py-4 bg-[#11172B]/50 flex flex-wrap items-center justify-between gap-4">
        <span className="text-xs font-mono text-[#8BE5E5]">
          Filter by Research Role in Review
        </span>
        <div
          className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#11172B] border border-[#AAB2C5]/15"
          role="tablist"
          aria-label="Filter studied body structures"
        >
          {[
            { id: 'all', label: 'All Studied (9)' },
            { id: 'medicine', label: 'Medicine & Vaccine (6)' },
            { id: 'vaccine', label: 'Vaccine Testing (Tonsils)' },
            { id: 'multimodel', label: '3-Model Systems (2)' },
          ].map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleFilterChange(tab.id as AtlasFilter)}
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

      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Left: Interactive Anatomical Body Visualization */}
        <div className="lg:col-span-6 p-6 bg-[#11172B]/70 border-b lg:border-b-0 lg:border-r border-[#AAB2C5]/12 flex flex-col justify-between">
          <div className="flex items-center justify-between gap-2 mb-4">
            <span className="text-xs font-mono text-[#8BE5E5]">Interactive Body Map</span>
            <span className="text-xs font-mono text-[#AAB2C5]">Click any organ node</span>
          </div>

          <div className="relative flex items-center justify-center py-2">
            <svg
              viewBox="0 0 320 510"
              className="w-full max-w-[330px] h-auto"
              role="img"
              aria-label="Interactive anatomical diagram highlighting nine body structures studied using COVID-19 organoids"
            >
              {/* Clean anatomical silhouette */}
              <g
                fill="#1D2645"
                fillOpacity="0.65"
                stroke="#8BE5E5"
                strokeOpacity="0.28"
                strokeWidth="1.5"
              >
                <ellipse cx="160" cy="56" rx="34" ry="42" />
                <path d="M 144 95 L 144 122 L 176 122 L 176 95" />
                <path d="M 144 122 Q 100 128 84 156 L 76 280 L 106 284 L 112 184 L 116 355 L 204 355 L 208 184 L 214 284 L 244 280 L 236 156 Q 220 128 176 122 Z" />
                <path d="M 116 355 L 110 492 L 150 492 L 156 376 L 164 376 L 170 492 L 210 492 L 204 355 Z" />
              </g>

              {/* Subtle anatomical structure hints */}
              <g opacity="0.5">
                <ellipse cx="136" cy="186" rx="20" ry="30" fill="#42D6C5" fillOpacity="0.16" />
                <ellipse cx="184" cy="186" rx="20" ry="30" fill="#42D6C5" fillOpacity="0.16" />
                <circle cx="168" cy="198" r="12" fill="#A78BFA" fillOpacity="0.25" />
                <rect
                  x="136"
                  y="296"
                  width="48"
                  height="42"
                  rx="14"
                  fill="#42D6C5"
                  fillOpacity="0.14"
                />
                <path
                  d="M 188 360 Q 204 390 192 435 M 196 385 L 218 395"
                  fill="none"
                  stroke="#8BE5E5"
                  strokeOpacity="0.4"
                  strokeWidth="1.4"
                />
              </g>

              {/* Interactive Organ Markers + Leader Labels */}
              {STUDIED_ORGANS.map((organ) => {
                const isActive = organ.id === selectedId;
                const inFilter = matchesFilter(organ, filter);
                const labelX = organ.labelSide === 'left' ? 16 : 304;
                const anchor = organ.labelSide === 'left' ? 'start' : 'end';
                const lineEndX = organ.labelSide === 'left' ? 68 : 252;

                return (
                  <g
                    key={organ.id}
                    onClick={() => setSelectedId(organ.id)}
                    className="cursor-pointer"
                    opacity={inFilter ? 1 : 0.25}
                    role="button"
                    tabIndex={0}
                    aria-label={`Inspect ${organ.name} organoid details`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedId(organ.id);
                      }
                    }}
                  >
                    <line
                      x1={organ.cx}
                      y1={organ.cy}
                      x2={lineEndX}
                      y2={organ.cy}
                      stroke={isActive ? '#42D6C5' : '#AAB2C5'}
                      strokeOpacity={isActive ? 0.9 : 0.3}
                      strokeWidth={isActive ? 1.6 : 1}
                      strokeDasharray={isActive ? 'none' : '2 3'}
                    />

                    {isActive && (
                      <circle
                        cx={organ.cx}
                        cy={organ.cy}
                        r="14"
                        fill="#42D6C5"
                        fillOpacity="0.2"
                        stroke="#42D6C5"
                        strokeWidth="1.2"
                      />
                    )}

                    <circle
                      cx={organ.cx}
                      cy={organ.cy}
                      r={isActive ? 7.5 : 5.5}
                      fill={isActive ? '#42D6C5' : '#A78BFA'}
                      stroke="#11172B"
                      strokeWidth="1.5"
                    />

                    <text
                      x={labelX}
                      y={organ.cy + 4}
                      textAnchor={anchor}
                      fill={isActive ? '#42D6C5' : '#AAB2C5'}
                      fontSize={isActive ? '12.5' : '11.5'}
                      fontWeight={isActive ? '600' : '500'}
                      fontFamily="Plus Jakarta Sans, sans-serif"
                    >
                      {organ.name}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Right: Selector Grid + Active Organ Detail Card */}
        <div className="lg:col-span-6 p-6 flex flex-col justify-between gap-6">
          <div>
            <p className="text-xs font-mono text-[#AAB2C5] mb-3">
              Nine Body Structures Identified in the Review
            </p>
            <div className="grid grid-cols-3 gap-2">
              {STUDIED_ORGANS.map((organ) => {
                const active = organ.id === selectedId;
                const inFilter = matchesFilter(organ, filter);
                return (
                  <button
                    key={organ.id}
                    type="button"
                    onClick={() => setSelectedId(organ.id)}
                    className={`px-3 py-2 rounded-lg text-xs font-medium text-left transition-colors whitespace-nowrap truncate cursor-pointer border ${
                      active
                        ? 'bg-[#42D6C5] text-[#11172B] border-[#42D6C5] font-semibold'
                        : inFilter
                        ? 'bg-[#11172B]/70 text-[#F7F8FC] border-[#AAB2C5]/15 hover:border-[#42D6C5]/40'
                        : 'bg-[#11172B]/30 text-[#AAB2C5]/45 border-[#AAB2C5]/10'
                    }`}
                  >
                    {organ.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-lg border border-[#AAB2C5]/15 bg-[#11172B]/85 p-5 space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#AAB2C5]/12 pb-3">
              <h3 className="text-2xl font-bold text-[#F7F8FC]">{selectedOrgan.name}</h3>
              <span className="text-xs font-mono text-[#8BE5E5]">
                Source · {selectedOrgan.cellSource}
              </span>
            </div>

            <div className="space-y-3 text-sm">
              <div>
                <p className="text-xs font-mono text-[#AAB2C5] mb-1">Location in the Body</p>
                <p className="text-[#F7F8FC] leading-relaxed">{selectedOrgan.location}</p>
              </div>

              <div>
                <p className="text-xs font-mono text-[#AAB2C5] mb-1">Basic Function</p>
                <p className="text-[#AAB2C5] leading-relaxed">{selectedOrgan.basicFunction}</p>
              </div>

              <div>
                <p className="text-xs font-mono text-[#42D6C5] mb-1">
                  Relevance to COVID-19 Review
                </p>
                <p className="text-[#F7F8FC] leading-relaxed">{selectedOrgan.relevanceToReview}</p>
              </div>

              {selectedOrgan.specialNote && (
                <div className="rounded-md border border-[#A78BFA]/30 bg-[#292044]/60 p-3">
                  <p className="text-xs font-mono text-[#A78BFA] mb-1">Specific Article Finding</p>
                  <p className="text-xs text-[#F7F8FC] leading-relaxed">
                    {selectedOrgan.specialNote}
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="border-t border-[#AAB2C5]/12 pt-4 text-xs text-[#AAB2C5] leading-relaxed">
            <strong className="text-[#F7F8FC] font-medium">Multiple models for organ systems:</strong>{' '}
            Some body parts are multi-part organ systems. For those systems, researchers created more
            than one organoid model—specifically, the review mentions{' '}
            <span className="text-[#8BE5E5] font-medium">three organoids for the intestines</span> and{' '}
            <span className="text-[#8BE5E5] font-medium">three organoids for the lungs</span>.
          </div>
        </div>
      </div>
    </div>
  );
};
