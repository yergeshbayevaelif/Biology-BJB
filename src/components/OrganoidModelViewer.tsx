import React, { useState } from 'react';
import { Check } from 'lucide-react';

interface OrganoidPart {
  id: string;
  name: string;
  role: string;
}

const ORGANOID_PARTS: OrganoidPart[] = [
  {
    id: 'cells',
    name: 'Tissue-Specific Human Cells',
    role: 'Differentiated cells arranged in three dimensions to represent specific human organ tissue.',
  },
  {
    id: 'lumen',
    name: '3D Cavity & Curved Architecture',
    role: 'Three-dimensional structure that mimics tissue geometry more closely than flat single-layer cultures.',
  },
  {
    id: 'scaffold',
    name: 'Laboratory Culture Environment',
    role: 'Nutrient-rich laboratory support allowing miniature organoids to grow and respond to viral infection.',
  },
];

export const OrganoidModelViewer: React.FC = () => {
  const [selectedPart, setSelectedPart] = useState<string>('cells');
  const [cellComparison, setCellComparison] = useState<'stem' | 'adult'>('stem');

  const activePart = ORGANOID_PARTS.find((p) => p.id === selectedPart) || ORGANOID_PARTS[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* Left: Interactive 3D Organoid Anatomy */}
      <div className="lg:col-span-6 rounded-xl border border-[#AAB2C5]/15 bg-[#161E38]/80 p-6 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-3 mb-4">
            <span className="text-xs font-mono text-[#8BE5E5]">3D Laboratory Organoid Diagram</span>
            <span className="text-xs font-mono text-[#AAB2C5]">Click a region to inspect</span>
          </div>

          <div className="rounded-lg border border-[#AAB2C5]/12 bg-[#11172B] p-4 mb-5">
            <svg
              viewBox="0 0 420 260"
              className="w-full h-auto"
              role="img"
              aria-label="Labeled diagram of a 3D human organoid grown in a laboratory culture dish"
            >
              {/* Culture Dish Base */}
              <ellipse
                cx="210"
                cy="214"
                rx="168"
                ry="30"
                fill="#182240"
                stroke="#AAB2C5"
                strokeOpacity="0.25"
              />
              <path
                d="M 42 186 L 42 214 A 168 30 0 0 0 378 214 L 378 186"
                fill="#161E38"
                fillOpacity="0.7"
                stroke="#AAB2C5"
                strokeOpacity="0.22"
              />
              <ellipse
                cx="210"
                cy="186"
                rx="168"
                ry="30"
                fill="#292044"
                fillOpacity="0.45"
                stroke="#8BE5E5"
                strokeOpacity="0.3"
              />

              {/* Culture Medium Dome */}
              <g onClick={() => setSelectedPart('scaffold')} className="cursor-pointer">
                <ellipse
                  cx="210"
                  cy="168"
                  rx="116"
                  ry="48"
                  fill="#42D6C5"
                  fillOpacity={selectedPart === 'scaffold' ? 0.16 : 0.08}
                  stroke="#42D6C5"
                  strokeOpacity={selectedPart === 'scaffold' ? 0.85 : 0.35}
                  strokeWidth={selectedPart === 'scaffold' ? 2 : 1}
                />
              </g>

              {/* 3D Organoid Ring */}
              <g onClick={() => setSelectedPart('cells')} className="cursor-pointer">
                {[
                  { x: 162, y: 120 },
                  { x: 184, y: 102 },
                  { x: 210, y: 95 },
                  { x: 238, y: 102 },
                  { x: 258, y: 120 },
                  { x: 266, y: 146 },
                  { x: 254, y: 170 },
                  { x: 230, y: 182 },
                  { x: 202, y: 184 },
                  { x: 174, y: 174 },
                  { x: 156, y: 150 },
                ].map((pt, i) => (
                  <g key={`org-cell-${i}`}>
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r="14"
                      fill={i % 2 === 0 ? '#42D6C5' : '#A78BFA'}
                      fillOpacity="0.82"
                      stroke={selectedPart === 'cells' ? '#F7F8FC' : '#11172B'}
                      strokeWidth={selectedPart === 'cells' ? 1.8 : 1.2}
                    />
                    <circle cx={pt.x} cy={pt.y} r="3.5" fill="#11172B" fillOpacity="0.65" />
                  </g>
                ))}
              </g>

              {/* Lumen Interior */}
              <g onClick={() => setSelectedPart('lumen')} className="cursor-pointer">
                <ellipse
                  cx="210"
                  cy="140"
                  rx="38"
                  ry="28"
                  fill="#11172B"
                  fillOpacity="0.85"
                  stroke={selectedPart === 'lumen' ? '#8BE5E5' : '#8BE5E5'}
                  strokeOpacity={selectedPart === 'lumen' ? 1 : 0.4}
                  strokeWidth={selectedPart === 'lumen' ? 2.2 : 1.2}
                />
                <text
                  x="210"
                  y="143"
                  textAnchor="middle"
                  fill="#8BE5E5"
                  fontSize="10"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  3D Lumen
                </text>
              </g>

              {/* Pointer Callout Labels */}
              <line x1="242" y1="98" x2="318" y2="54" stroke="#8BE5E5" strokeOpacity="0.6" />
              <text x="322" y="57" fill="#F7F8FC" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif">
                3D Tissue Cells
              </text>

              <line x1="175" y1="140" x2="88" y2="96" stroke="#A78BFA" strokeOpacity="0.65" />
              <text
                x="84"
                y="94"
                textAnchor="end"
                fill="#F7F8FC"
                fontSize="11"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                Internal Cavity
              </text>

              <line x1="312" y1="178" x2="352" y2="152" stroke="#42D6C5" strokeOpacity="0.65" />
              <text x="356" y="154" fill="#F7F8FC" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif">
                Lab Medium
              </text>
            </svg>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {ORGANOID_PARTS.map((part) => (
              <button
                key={part.id}
                type="button"
                onClick={() => setSelectedPart(part.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedPart === part.id
                    ? 'bg-[#42D6C5] text-[#11172B] font-semibold'
                    : 'bg-[#292044]/75 text-[#AAB2C5] hover:text-[#F7F8FC]'
                }`}
              >
                {part.name}
              </button>
            ))}
          </div>
          <p className="text-sm text-[#AAB2C5] leading-relaxed">{activePart.role}</p>
        </div>
      </div>

      {/* Right: Stem Cells vs. Adult Cells Comparison */}
      <div className="lg:col-span-6 rounded-xl border border-[#AAB2C5]/15 bg-[#161E38]/80 p-6 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-4 mb-5">
            <h3 className="text-xl font-semibold text-[#F7F8FC]">Stem Cells vs. Adult Cells</h3>
            <div className="flex items-center gap-1 p-1 rounded-lg bg-[#11172B] border border-[#AAB2C5]/15">
              <button
                type="button"
                onClick={() => setCellComparison('stem')}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  cellComparison === 'stem'
                    ? 'bg-[#42D6C5] text-[#11172B] font-semibold'
                    : 'text-[#AAB2C5] hover:text-[#F7F8FC]'
                }`}
              >
                Stem Cells
              </button>
              <button
                type="button"
                onClick={() => setCellComparison('adult')}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  cellComparison === 'adult'
                    ? 'bg-[#A78BFA] text-[#11172B] font-semibold'
                    : 'text-[#AAB2C5] hover:text-[#F7F8FC]'
                }`}
              >
                Adult Cells
              </button>
            </div>
          </div>

          {/* Active cell pathway spotlight */}
          <div className="rounded-lg border border-[#AAB2C5]/15 bg-[#11172B]/80 p-5 mb-5">
            {cellComparison === 'stem' ? (
              <div className="space-y-3">
                <p className="text-xs font-mono text-[#42D6C5]">Cell Origin · Stem Cells</p>
                <h4 className="text-lg font-semibold text-[#F7F8FC]">
                  Special Cells Capable of Becoming Many Cell Types
                </h4>
                <ul className="space-y-2.5 text-sm text-[#AAB2C5]">
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#42D6C5] shrink-0 mt-0.5" />
                    <span>
                      Can develop into many different specialized cell types, including brain, lung,
                      and heart cells.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#42D6C5] shrink-0 mt-0.5" />
                    <span>Can grow and develop quickly in laboratory culture.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#42D6C5] shrink-0 mt-0.5" />
                    <span>
                      Their organoids may behave more like cells from an early developmental stage.
                    </span>
                  </li>
                </ul>
              </div>
            ) : (
              <div className="space-y-3">
                <p className="text-xs font-mono text-[#A78BFA]">Cell Origin · Adult Cells</p>
                <h4 className="text-lg font-semibold text-[#F7F8FC]">
                  Mature Tissue Cells from Adult Organs
                </h4>
                <ul className="space-y-2.5 text-sm text-[#AAB2C5]">
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#A78BFA] shrink-0 mt-0.5" />
                    <span>Are already mature, tissue-specific cells.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#A78BFA] shrink-0 mt-0.5" />
                    <span>
                      Were used in certain organoid models to investigate how SARS-CoV-2 affects
                      adult tissues.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#A78BFA] shrink-0 mt-0.5" />
                    <span>
                      Complement stem-cell models by representing mature biological behavior rather
                      than early developmental stages.
                    </span>
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Why Organoids Are Useful Summary */}
        <div className="border-t border-[#AAB2C5]/12 pt-4">
          <p className="text-xs font-mono text-[#8BE5E5] mb-2.5">
            Why Researchers Use Organoids
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#AAB2C5]">
            <div className="rounded-lg border border-[#AAB2C5]/12 bg-[#11172B]/50 p-3">
              Help researchers study human diseases in 3D human tissue models.
            </div>
            <div className="rounded-lg border border-[#AAB2C5]/12 bg-[#11172B]/50 p-3">
              Allow scientists to observe how viruses enter and affect human cells.
            </div>
            <div className="rounded-lg border border-[#AAB2C5]/12 bg-[#11172B]/50 p-3">
              Support research into potential medicines and vaccines.
            </div>
            <div className="rounded-lg border border-[#AAB2C5]/12 bg-[#11172B]/50 p-3">
              Provide human-cell models without relying exclusively on animal models.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
