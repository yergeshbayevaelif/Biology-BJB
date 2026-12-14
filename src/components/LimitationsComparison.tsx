import React, { useState } from 'react';

export const LimitationsComparison: React.FC = () => {
  const [focus, setFocus] = useState<'immune' | 'connected'>('immune');

  return (
    <div className="space-y-6">
      {/* Limitation Selector Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          className="flex items-center gap-1 p-1 rounded-lg bg-[#161E38] border border-[#AAB2C5]/15"
          role="tablist"
          aria-label="Select limitation focus"
        >
          <button
            type="button"
            role="tab"
            aria-selected={focus === 'immune'}
            onClick={() => setFocus('immune')}
            className={`px-3.5 py-2 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              focus === 'immune'
                ? 'bg-[#42D6C5] text-[#11172B] font-semibold'
                : 'text-[#AAB2C5] hover:text-[#F7F8FC]'
            }`}
          >
            Limitation 01 · Missing Immune Cells
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={focus === 'connected'}
            onClick={() => setFocus('connected')}
            className={`px-3.5 py-2 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              focus === 'connected'
                ? 'bg-[#A78BFA] text-[#11172B] font-semibold'
                : 'text-[#AAB2C5] hover:text-[#F7F8FC]'
            }`}
          >
            Limitation 02 · Disconnected Organs
          </button>
        </div>

        <span className="text-xs font-mono text-[#AAB2C5]">
          Side-by-side structural comparison
        </span>
      </div>

      {/* Left vs Right Visual Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        {/* LEFT: Current Isolated Organoid */}
        <div className="rounded-xl border border-[#AAB2C5]/20 bg-[#161E38]/85 p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 border-b border-[#AAB2C5]/12 pb-3 mb-5">
              <span className="text-xs font-mono text-[#AAB2C5]">Current Limitation</span>
              <span className="text-xs font-mono text-[#F87171]">Isolated Single-Tissue Model</span>
            </div>

            <div className="rounded-lg border border-[#AAB2C5]/12 bg-[#11172B] p-4 mb-5">
              <svg
                viewBox="0 0 360 220"
                className="w-full h-auto"
                role="img"
                aria-label="Diagram of an isolated organoid containing only one tissue type and no immune cells"
              >
                {/* Dish boundary */}
                <rect
                  x="22"
                  y="20"
                  width="316"
                  height="180"
                  rx="12"
                  fill="#161E38"
                  fillOpacity="0.55"
                  stroke="#AAB2C5"
                  strokeOpacity="0.2"
                  strokeDasharray="4 4"
                />

                {/* Isolated single organoid cluster */}
                <circle
                  cx="180"
                  cy="108"
                  r="48"
                  fill="#292044"
                  stroke="#A78BFA"
                  strokeWidth="2"
                />
                {[0, 60, 120, 180, 240, 300].map((deg) => {
                  const rad = (deg * Math.PI) / 180;
                  return (
                    <circle
                      key={`iso-${deg}`}
                      cx={180 + Math.cos(rad) * 28}
                      cy={108 + Math.sin(rad) * 28}
                      r="10"
                      fill="#A78BFA"
                      fillOpacity="0.7"
                    />
                  );
                })}
                <circle cx="180" cy="108" r="14" fill="#11172B" stroke="#8BE5E5" strokeOpacity="0.4" />

                {/* Absent immune cell outline */}
                <g opacity={focus === 'immune' ? 1 : 0.4}>
                  <circle
                    cx="78"
                    cy="70"
                    r="16"
                    fill="none"
                    stroke="#F87171"
                    strokeWidth="1.5"
                    strokeDasharray="3 3"
                  />
                  <line x1="69" y1="61" x2="87" y2="79" stroke="#F87171" strokeWidth="1.5" />
                  <line x1="87" y1="61" x2="69" y2="79" stroke="#F87171" strokeWidth="1.5" />
                  <text
                    x="78"
                    y="102"
                    textAnchor="middle"
                    fill="#FCA5A5"
                    fontSize="10"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    No Immune Cells
                  </text>
                </g>

                {/* Absent connection outline */}
                <g opacity={focus === 'connected' ? 1 : 0.45}>
                  <circle
                    cx="290"
                    cy="150"
                    r="18"
                    fill="none"
                    stroke="#AAB2C5"
                    strokeOpacity="0.35"
                    strokeDasharray="3 3"
                  />
                  <line
                    x1="234"
                    y1="122"
                    x2="266"
                    y2="138"
                    stroke="#F87171"
                    strokeWidth="1.4"
                    strokeDasharray="3 3"
                  />
                  <text
                    x="284"
                    y="184"
                    textAnchor="middle"
                    fill="#AAB2C5"
                    fontSize="10"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    No Organ Link
                  </text>
                </g>

                <text
                  x="180"
                  y="176"
                  textAnchor="middle"
                  fill="#F7F8FC"
                  fontSize="11"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  Single Organ Tissue Only (e.g., Brain Cells Only)
                </text>
              </svg>
            </div>
          </div>

          <div className="space-y-2 text-sm text-[#AAB2C5]">
            <h4 className="font-semibold text-[#F7F8FC]">Isolated Organoid Model</h4>
            <p className="leading-relaxed">
              Contains only the specialized cells of the organ being studied (for example, a brain
              organoid contains only brain cells) and is observed one organoid at a time.
            </p>
          </div>
        </div>

        {/* RIGHT: Complete Connected Biological System */}
        <div className="rounded-xl border border-[#42D6C5]/35 bg-[#161E38]/85 p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 border-b border-[#AAB2C5]/12 pb-3 mb-5">
              <span className="text-xs font-mono text-[#42D6C5]">Biological Reality</span>
              <span className="text-xs font-mono text-[#8BE5E5]">
                Connected Multi-Organ + Immune System
              </span>
            </div>

            <div className="rounded-lg border border-[#AAB2C5]/12 bg-[#11172B] p-4 mb-5">
              <svg
                viewBox="0 0 360 220"
                className="w-full h-auto"
                role="img"
                aria-label="Diagram of a complete biological system with connected organs and active immune cells"
              >
                {/* Inter-organ circulation / signaling links */}
                <g opacity={focus === 'connected' ? 1 : 0.65}>
                  <path
                    d="M 102 82 Q 180 42 258 82"
                    fill="none"
                    stroke="#42D6C5"
                    strokeWidth="2"
                  />
                  <path
                    d="M 102 104 Q 140 156 180 158 Q 220 156 258 104"
                    fill="none"
                    stroke="#8BE5E5"
                    strokeWidth="2"
                  />
                  <line x1="118" y1="88" x2="242" y2="88" stroke="#A78BFA" strokeWidth="1.5" strokeDasharray="4 3" />
                </g>

                {/* Organ A */}
                <circle cx="96" cy="88" r="28" fill="#292044" stroke="#42D6C5" strokeWidth="2" />
                <text x="96" y="92" textAnchor="middle" fill="#F7F8FC" fontSize="11" fontWeight="600">
                  Lung
                </text>

                {/* Organ B */}
                <circle cx="264" cy="88" r="28" fill="#292044" stroke="#42D6C5" strokeWidth="2" />
                <text x="264" y="92" textAnchor="middle" fill="#F7F8FC" fontSize="11" fontWeight="600">
                  Heart
                </text>

                {/* Organ C */}
                <circle cx="180" cy="158" r="26" fill="#292044" stroke="#8BE5E5" strokeWidth="2" />
                <text x="180" y="162" textAnchor="middle" fill="#F7F8FC" fontSize="11" fontWeight="600">
                  Kidney
                </text>

                {/* Immune Cells interacting across system */}
                <g opacity={focus === 'immune' ? 1 : 0.6}>
                  {[
                    { x: 146, y: 66 },
                    { x: 214, y: 66 },
                    { x: 180, y: 108 },
                  ].map((ic, idx) => (
                    <g key={`immune-${idx}`}>
                      <circle cx={ic.x} cy={ic.y} r="10" fill="#42D6C5" fillOpacity="0.28" stroke="#42D6C5" strokeWidth="1.6" />
                      <circle cx={ic.x} cy={ic.y} r="4" fill="#8BE5E5" />
                    </g>
                  ))}
                  <text
                    x="180"
                    y="28"
                    textAnchor="middle"
                    fill="#42D6C5"
                    fontSize="10.5"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    Active Immune Cell Response & Cross-Organ Signaling
                  </text>
                </g>

                <text
                  x="180"
                  y="204"
                  textAnchor="middle"
                  fill="#8BE5E5"
                  fontSize="11"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  Human Organs Interact & Immune Cells Respond Over Time
                </text>
              </svg>
            </div>
          </div>

          <div className="space-y-2 text-sm text-[#AAB2C5]">
            <h4 className="font-semibold text-[#F7F8FC]">Connected Living System</h4>
            <p className="leading-relaxed">
              In the human body, immune cells fight infection—sometimes even damaging tissue in the
              process—while connected organs influence one another when one organ is harmed.
            </p>
          </div>
        </div>
      </div>

      {/* Detailed Explanation Cards for Both Limitations */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div
          className={`rounded-xl border p-6 transition-colors ${
            focus === 'immune'
              ? 'border-[#42D6C5]/55 bg-[#161E38]'
              : 'border-[#AAB2C5]/15 bg-[#161E38]/60'
          }`}
        >
          <p className="text-xs font-mono text-[#42D6C5] mb-1">Limitation 01</p>
          <h3 className="text-lg font-semibold text-[#F7F8FC] mb-2">Missing Immune Cells</h3>
          <p className="text-sm text-[#AAB2C5] leading-relaxed mb-3">
            Organoids generally contain only the cells of the modeled organ and lack immune cells,
            making it difficult to observe:
          </p>
          <ul className="space-y-1.5 text-sm text-[#F7F8FC]">
            <li>· How immune cells respond to a viral infection.</li>
            <li>· How a disease develops over time with immune involvement.</li>
            <li>· Whether immune cells damage body tissues while fighting the virus.</li>
          </ul>
        </div>

        <div
          className={`rounded-xl border p-6 transition-colors ${
            focus === 'connected'
              ? 'border-[#A78BFA]/55 bg-[#161E38]'
              : 'border-[#AAB2C5]/15 bg-[#161E38]/60'
          }`}
        >
          <p className="text-xs font-mono text-[#A78BFA] mb-1">Limitation 02</p>
          <h3 className="text-lg font-semibold text-[#F7F8FC] mb-2">Organs Are Not Connected</h3>
          <p className="text-sm text-[#AAB2C5] leading-relaxed mb-3">
            Organoids are typically studied separately rather than as linked biological systems:
          </p>
          <ul className="space-y-1.5 text-sm text-[#F7F8FC]">
            <li>· Scientists can observe only one isolated organoid at a time.</li>
            <li>· Real human organs interact continuously rather than working on their own.</li>
            <li>· Harm to one organ during viral infection may influence how another organ works.</li>
          </ul>
        </div>
      </div>
    </div>
  );
};
