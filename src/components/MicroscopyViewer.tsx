import React, { useState } from 'react';

type ViewChannel = 'composite' | 'tissue' | 'virus';

const VIRUS_DOTS = [
  { x: 112, y: 120, r: 2.2 },
  { x: 134, y: 98, r: 2.8 },
  { x: 158, y: 88, r: 2.4 },
  { x: 196, y: 95, r: 3.1 },
  { x: 224, y: 118, r: 2.5 },
  { x: 238, y: 152, r: 2.7 },
  { x: 220, y: 184, r: 2.9 },
  { x: 185, y: 204, r: 2.3 },
  { x: 142, y: 198, r: 2.8 },
  { x: 110, y: 168, r: 2.4 },
  { x: 164, y: 142, r: 2.1 },
  { x: 192, y: 156, r: 2.5 },
  { x: 148, y: 164, r: 2.0 },
  { x: 256, y: 138, r: 2.2 },
  { x: 96, y: 142, r: 2.0 },
];

export const MicroscopyViewer: React.FC = () => {
  const [channel, setChannel] = useState<ViewChannel>('composite');
  const [infected, setInfected] = useState<boolean>(true);

  return (
    <div className="rounded-xl border border-[#AAB2C5]/15 bg-[#161E38]/80 p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#AAB2C5]/12 pb-4">
        <div>
          <p className="text-xs font-mono text-[#8BE5E5] mb-1">
            Interactive Specimen Observation · Inspired by Page 1 Microscopy
          </p>
          <h3 className="text-lg font-semibold text-[#F7F8FC]">
            Human Intestinal Organoids Exposed to SARS-CoV-2
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 p-1 rounded-lg bg-[#11172B] border border-[#AAB2C5]/15">
            <button
              type="button"
              onClick={() => setInfected(true)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                infected
                  ? 'bg-[#42D6C5] text-[#11172B] font-semibold'
                  : 'text-[#AAB2C5] hover:text-[#F7F8FC]'
              }`}
            >
              Infected with SARS-CoV-2
            </button>
            <button
              type="button"
              onClick={() => setInfected(false)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                !infected
                  ? 'bg-[#A78BFA] text-[#11172B] font-semibold'
                  : 'text-[#AAB2C5] hover:text-[#F7F8FC]'
              }`}
            >
              Uninfected Control
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7 rounded-lg border border-[#AAB2C5]/15 bg-[#0C1121] p-4">
          <svg
            viewBox="0 0 360 270"
            className="w-full h-auto"
            role="img"
            aria-label="Interactive microscopy schematic of human intestinal organoids with toggleable tissue and SARS-CoV-2 viral signal channels"
          >
            <defs>
              <radialGradient id="microBg" cx="50%" cy="50%" r="55%">
                <stop offset="0%" stopColor="#1B253B" />
                <stop offset="100%" stopColor="#0C1121" />
              </radialGradient>
              <radialGradient id="orgGreen" cx="42%" cy="40%" r="58%">
                <stop offset="0%" stopColor="#155E4B" stopOpacity="0.85" />
                <stop offset="75%" stopColor="#1E7B59" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#0D3B2E" stopOpacity="0.95" />
              </radialGradient>
            </defs>

            <rect width="360" height="270" rx="8" fill="url(#microBg)" />

            {/* Organoid Tissue Channel */}
            {(channel === 'composite' || channel === 'tissue') && (
              <g>
                <circle
                  cx="175"
                  cy="142"
                  r="80"
                  fill="url(#orgGreen)"
                  stroke="#42D6C5"
                  strokeOpacity="0.65"
                  strokeWidth="2.5"
                />
                {/* Cellular structural granules along intestinal epithelium */}
                {Array.from({ length: 18 }).map((_, i) => {
                  const angle = (i * Math.PI * 2) / 18;
                  const r = 64 + (i % 2) * 5;
                  return (
                    <circle
                      key={`tcell-${i}`}
                      cx={175 + Math.cos(angle) * r}
                      cy={142 + Math.sin(angle) * r}
                      r="5.5"
                      fill="#F97316"
                      fillOpacity="0.55"
                    />
                  );
                })}
                {/* Inner lumen folds */}
                <circle
                  cx="175"
                  cy="142"
                  r="42"
                  fill="#0B221D"
                  fillOpacity="0.65"
                  stroke="#42D6C5"
                  strokeOpacity="0.25"
                />
              </g>
            )}

            {/* SARS-CoV-2 Virus Channel (Shown in white as described on PDF Page 1) */}
            {infected && (channel === 'composite' || channel === 'virus') && (
              <g>
                {VIRUS_DOTS.map((d, idx) => (
                  <g key={`vdot-${idx}`}>
                    <circle cx={d.x} cy={d.y} r={d.r * 2.1} fill="#FFFFFF" fillOpacity="0.18" />
                    <circle cx={d.x} cy={d.y} r={d.r} fill="#FFFFFF" />
                  </g>
                ))}
              </g>
            )}

            {/* Microscope HUD readout */}
            <text x="14" y="22" fill="#8BE5E5" fontSize="10" fontFamily="IBM Plex Mono, monospace">
              {infected ? 'State: SARS-CoV-2 Infected' : 'State: Uninfected Organoid'}
            </text>
            <text x="14" y="256" fill="#AAB2C5" fontSize="10" fontFamily="IBM Plex Mono, monospace">
              Channel: {channel === 'composite' ? 'Tissue + Virus (White)' : channel === 'tissue' ? 'Organoid Structure Only' : 'SARS-CoV-2 Signal (White)'}
            </text>
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-5">
          <div>
            <p className="text-xs font-mono text-[#AAB2C5] mb-2">Inspect Fluorescence Channels</p>
            <div className="flex flex-col gap-2">
              {[
                {
                  id: 'composite',
                  label: 'Composite View (Organoid + Virus)',
                  desc: 'Shows both the 3D intestinal organoid cells and SARS-CoV-2 particles.',
                },
                {
                  id: 'tissue',
                  label: 'Organoid Cell Structure Only',
                  desc: 'Isolates the human intestinal cells arranged around an internal cavity.',
                },
                {
                  id: 'virus',
                  label: 'SARS-CoV-2 Signal (White)',
                  desc: 'Isolates viral particles (shown in white, matching the Page 1 microscopy figure).',
                },
              ].map((opt) => {
                const active = channel === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setChannel(opt.id as ViewChannel)}
                    className={`text-left rounded-lg border p-3 transition-colors cursor-pointer ${
                      active
                        ? 'border-[#42D6C5] bg-[#292044]/75'
                        : 'border-[#AAB2C5]/15 bg-[#11172B]/65 hover:border-[#AAB2C5]/35'
                    }`}
                  >
                    <p className="text-xs font-semibold text-[#F7F8FC]">{opt.label}</p>
                    <p className="text-xs text-[#AAB2C5] mt-1 leading-relaxed">{opt.desc}</p>
                  </button>
                );
              })}
            </div>
          </div>

          <p className="text-xs text-[#AAB2C5] leading-relaxed border-t border-[#AAB2C5]/12 pt-3">
            Reference observation from Page 1 of the article: Human intestinal organoids infected
            with SARS-CoV-2, where viral particles appear in white (Hubrecht Institute microscopy).
          </p>
        </div>
      </div>
    </div>
  );
};
