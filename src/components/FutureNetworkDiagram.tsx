import React, { useState } from 'react';
import { Check } from 'lucide-react';

export const FutureNetworkDiagram: React.FC = () => {
  const [enableImmune, setEnableImmune] = useState<boolean>(true);
  const [enableLinks, setEnableLinks] = useState<boolean>(true);
  const [enable3DPrint, setEnable3DPrint] = useState<boolean>(false);

  return (
    <div className="rounded-xl border border-[#AAB2C5]/15 bg-[#161E38]/80 overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Interactive Conceptual Blueprint Canvas */}
        <div className="lg:col-span-7 p-6 bg-[#11172B]/75 border-b lg:border-b-0 lg:border-r border-[#AAB2C5]/12 flex flex-col justify-between">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <span className="text-xs font-mono text-[#8BE5E5]">
              Authors’ Proposed Future Concept (Not Yet Standard)
            </span>
            <span className="text-xs font-mono text-[#A78BFA]">
              Interactive Architecture Preview
            </span>
          </div>

          <div className="rounded-lg border border-[#AAB2C5]/12 bg-[#11172B] p-4">
            <svg
              viewBox="0 0 520 300"
              className="w-full h-auto"
              role="img"
              aria-label="Conceptual future connected organoid system incorporating immune cells, inter-organ channels, and 3D-printed architecture"
            >
              {/* Optional 3D-Printed Scaffold Grid */}
              {enable3DPrint && (
                <g opacity="0.55">
                  <rect
                    x="36"
                    y="24"
                    width="448"
                    height="252"
                    rx="14"
                    fill="none"
                    stroke="#A78BFA"
                    strokeWidth="1.5"
                    strokeDasharray="6 4"
                  />
                  <path
                    d="M 36 88 L 484 88 M 36 150 L 484 150 M 36 212 L 484 212 M 148 24 L 148 276 M 260 24 L 260 276 M 372 24 L 372 276"
                    stroke="#A78BFA"
                    strokeOpacity="0.22"
                    strokeWidth="1"
                  />
                  <text
                    x="50"
                    y="44"
                    fill="#D8C9FF"
                    fontSize="10.5"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    Proposed 3D-Printed Complex Scaffold
                  </text>
                </g>
              )}

              {/* Optional Inter-Organ Channels */}
              {enableLinks && (
                <g>
                  <path
                    d="M 140 110 C 200 72 320 72 380 110"
                    fill="none"
                    stroke="#42D6C5"
                    strokeWidth="3"
                  />
                  <path
                    d="M 140 128 C 175 190 210 212 260 212 C 310 212 345 190 380 128"
                    fill="none"
                    stroke="#8BE5E5"
                    strokeWidth="2.5"
                  />
                  <line x1="154" y1="118" x2="366" y2="118" stroke="#42D6C5" strokeOpacity="0.55" strokeWidth="1.5" strokeDasharray="4 4" />
                  <text
                    x="260"
                    y="72"
                    textAnchor="middle"
                    fill="#42D6C5"
                    fontSize="10.5"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    Connected Organoid Channels
                  </text>
                </g>
              )}

              {/* Organoid Node 1: Lung */}
              <g transform="translate(120, 118)">
                <circle r="38" fill="#292044" stroke="#42D6C5" strokeWidth="2.2" />
                <text y="-3" textAnchor="middle" fill="#F7F8FC" fontSize="12" fontWeight="600">
                  Lung
                </text>
                <text y="13" textAnchor="middle" fill="#8BE5E5" fontSize="10">
                  Organoid
                </text>
              </g>

              {/* Organoid Node 2: Heart */}
              <g transform="translate(400, 118)">
                <circle r="38" fill="#292044" stroke="#42D6C5" strokeWidth="2.2" />
                <text y="-3" textAnchor="middle" fill="#F7F8FC" fontSize="12" fontWeight="600">
                  Heart
                </text>
                <text y="13" textAnchor="middle" fill="#8BE5E5" fontSize="10">
                  Organoid
                </text>
              </g>

              {/* Organoid Node 3: Liver / Intestine */}
              <g transform="translate(260, 212)">
                <circle r="38" fill="#292044" stroke="#8BE5E5" strokeWidth="2.2" />
                <text y="-3" textAnchor="middle" fill="#F7F8FC" fontSize="12" fontWeight="600">
                  Intestinal
                </text>
                <text y="13" textAnchor="middle" fill="#8BE5E5" fontSize="10">
                  Organoid
                </text>
              </g>

              {/* Optional Immune Cells */}
              {enableImmune && (
                <g>
                  {[
                    { x: 158, y: 98 },
                    { x: 260, y: 120 },
                    { x: 362, y: 98 },
                    { x: 222, y: 194 },
                    { x: 298, y: 194 },
                  ].map((pt, i) => (
                    <g key={`future-imm-${i}`}>
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r="11"
                        fill="#42D6C5"
                        fillOpacity="0.28"
                        stroke="#42D6C5"
                        strokeWidth="1.6"
                      />
                      <circle cx={pt.x} cy={pt.y} r="4.5" fill="#F7F8FC" />
                    </g>
                  ))}
                  <text
                    x="260"
                    y="150"
                    textAnchor="middle"
                    fill="#F7F8FC"
                    fontSize="10.5"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    Integrated Immune Cells
                  </text>
                </g>
              )}
            </svg>
          </div>

          <p className="mt-4 text-xs text-[#AAB2C5] leading-relaxed">
            Toggle the three proposals on the right to visualize how the authors suggest improving
            organoid research beyond single-organoid, immune-free models.
          </p>
        </div>

        {/* Right: 3 Interactive Proposal Toggles */}
        <div className="lg:col-span-5 p-6 flex flex-col justify-between gap-5">
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-[#F7F8FC]">
              Proposed Future Improvements
            </h3>
            <p className="text-sm text-[#AAB2C5] leading-relaxed">
              The authors clearly distinguish these forward-looking recommendations from current
              established methods reviewed in the 2022 paper:
            </p>

            {/* Proposal 1 */}
            <button
              type="button"
              onClick={() => setEnableImmune((v) => !v)}
              className={`w-full text-left rounded-lg border p-4 transition-colors cursor-pointer ${
                enableImmune
                  ? 'border-[#42D6C5]/60 bg-[#292044]/70'
                  : 'border-[#AAB2C5]/15 bg-[#11172B]/60 hover:border-[#AAB2C5]/35'
              }`}
            >
              <div className="flex items-center justify-between gap-3 mb-1.5">
                <span className="text-sm font-semibold text-[#F7F8FC]">
                  01. Include Immune Cells
                </span>
                <span
                  className={`inline-flex items-center justify-center w-5 h-5 rounded border ${
                    enableImmune
                      ? 'bg-[#42D6C5] border-[#42D6C5] text-[#11172B]'
                      : 'border-[#AAB2C5]/40'
                  }`}
                >
                  {enableImmune && <Check className="w-3.5 h-3.5" />}
                </span>
              </div>
              <p className="text-xs text-[#AAB2C5] leading-relaxed">
                Observe how immune cells respond to viral infection over time and whether immune
                activity damages host tissue.
              </p>
            </button>

            {/* Proposal 2 */}
            <button
              type="button"
              onClick={() => setEnableLinks((v) => !v)}
              className={`w-full text-left rounded-lg border p-4 transition-colors cursor-pointer ${
                enableLinks
                  ? 'border-[#42D6C5]/60 bg-[#292044]/70'
                  : 'border-[#AAB2C5]/15 bg-[#11172B]/60 hover:border-[#AAB2C5]/35'
              }`}
            >
              <div className="flex items-center justify-between gap-3 mb-1.5">
                <span className="text-sm font-semibold text-[#F7F8FC]">
                  02. Connect Different Organoids
                </span>
                <span
                  className={`inline-flex items-center justify-center w-5 h-5 rounded border ${
                    enableLinks
                      ? 'bg-[#42D6C5] border-[#42D6C5] text-[#11172B]'
                      : 'border-[#AAB2C5]/40'
                  }`}
                >
                  {enableLinks && <Check className="w-3.5 h-3.5" />}
                </span>
              </div>
              <p className="text-xs text-[#AAB2C5] leading-relaxed">
                Link organoid models together to study how viral harm to one organ influences how
                other organs function.
              </p>
            </button>

            {/* Proposal 3 */}
            <button
              type="button"
              onClick={() => setEnable3DPrint((v) => !v)}
              className={`w-full text-left rounded-lg border p-4 transition-colors cursor-pointer ${
                enable3DPrint
                  ? 'border-[#A78BFA]/70 bg-[#292044]/70'
                  : 'border-[#AAB2C5]/15 bg-[#11172B]/60 hover:border-[#AAB2C5]/35'
              }`}
            >
              <div className="flex items-center justify-between gap-3 mb-1.5">
                <span className="text-sm font-semibold text-[#F7F8FC]">
                  03. Explore 3D-Printing Technology
                </span>
                <span
                  className={`inline-flex items-center justify-center w-5 h-5 rounded border ${
                    enable3DPrint
                      ? 'bg-[#A78BFA] border-[#A78BFA] text-[#11172B]'
                      : 'border-[#AAB2C5]/40'
                  }`}
                >
                  {enable3DPrint && <Check className="w-3.5 h-3.5" />}
                </span>
              </div>
              <p className="text-xs text-[#AAB2C5] leading-relaxed">
                Authors suggest 3D-printing technology might help fabricate more complex,
                interconnected organoid systems in the future.
              </p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
