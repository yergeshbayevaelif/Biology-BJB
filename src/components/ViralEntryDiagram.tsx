import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from 'lucide-react';
import { VIRAL_ENTRY_STEPS } from '../data/researchData';

export const ViralEntryDiagram: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(1);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveStep((prev) => (prev >= 5 ? 1 : prev + 1));
    }, 2400);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const current = VIRAL_ENTRY_STEPS[activeStep - 1];

  // Position and visual state of SARS-CoV-2 particle across the 5 stages
  const virusX =
    activeStep === 1
      ? 110
      : activeStep === 2
      ? 210
      : activeStep === 3
      ? 295
      : activeStep === 4
      ? 400
      : 420;

  const virusY = activeStep === 1 ? 120 : activeStep === 2 ? 150 : 165;

  const renderVirion = (cx: number, cy: number, scale = 1, keyPrefix = 'main', damaged = false) => {
    const spikes = 10;
    return (
      <g key={keyPrefix} transform={`translate(${cx}, ${cy}) scale(${scale})`}>
        {Array.from({ length: spikes }).map((_, idx) => {
          const angle = (idx * Math.PI * 2) / spikes;
          const x1 = Math.cos(angle) * 18;
          const y1 = Math.sin(angle) * 18;
          const x2 = Math.cos(angle) * 28;
          const y2 = Math.sin(angle) * 28;
          return (
            <g key={`${keyPrefix}-spike-${idx}`}>
              <line
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={damaged ? '#F87171' : '#A78BFA'}
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <circle cx={x2} cy={y2} r="3.6" fill={damaged ? '#FCA5A5' : '#D8C9FF'} />
            </g>
          );
        })}
        <circle
          cx="0"
          cy="0"
          r="19"
          fill={damaged ? '#7F1D1D' : '#292044'}
          stroke={damaged ? '#F87171' : '#A78BFA'}
          strokeWidth="2.2"
        />
        {/* Internal RNA coil hint */}
        <path
          d="M -8 -2 Q -3 -9 2 -2 T 9 2"
          fill="none"
          stroke="#8BE5E5"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </g>
    );
  };

  return (
    <div className="rounded-xl border border-[#AAB2C5]/15 bg-[#161E38]/80 overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Interactive Stage (Left / Top) */}
        <div className="lg:col-span-7 p-6 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#AAB2C5]/12 bg-[#11172B]/65">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <span className="text-xs font-mono text-[#8BE5E5]">{current.stateLabel}</span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium bg-[#42D6C5] text-[#11172B] hover:bg-[#8BE5E5] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {isPlaying ? 'Pause' : 'Play Sequence'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setActiveStep(1);
                }}
                aria-label="Reset simulation to step 1"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-medium border border-[#AAB2C5]/20 text-[#AAB2C5] hover:text-[#F7F8FC] hover:border-[#AAB2C5]/40 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
            </div>
          </div>

          {/* Animated SVG Membrane & Intracellular View */}
          <div className="relative rounded-lg border border-[#AAB2C5]/12 bg-[#11172B] p-3">
            <svg
              viewBox="0 0 560 310"
              className="w-full h-auto"
              role="img"
              aria-label={`Diagram of SARS-CoV-2 stage ${activeStep}: ${current.title}`}
            >
              <defs>
                <linearGradient id="cellInterior" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop
                    offset="0%"
                    stopColor={activeStep === 5 ? '#451A2B' : '#1E294B'}
                    stopOpacity="0.92"
                  />
                  <stop
                    offset="100%"
                    stopColor={activeStep === 5 ? '#2B1325' : '#292044'}
                    stopOpacity="0.96"
                  />
                </linearGradient>
              </defs>

              {/* Extracellular space label */}
              <text x="20" y="26" fill="#AAB2C5" fontSize="11" fontFamily="IBM Plex Mono, monospace">
                Extracellular Space
              </text>

              {/* Human Cell Body (Right side of membrane) */}
              <path
                d={
                  activeStep === 5
                    ? 'M 248 16 Q 226 85 244 150 Q 224 220 248 296 L 548 296 L 548 16 Z'
                    : 'M 248 16 Q 238 155 248 296 L 548 296 L 548 16 Z'
                }
                fill="url(#cellInterior)"
              />

              {/* Intracellular label */}
              <text x="360" y="26" fill="#8BE5E5" fontSize="11" fontFamily="IBM Plex Mono, monospace">
                Human Cell Interior
              </text>

              {/* Host Cell Nucleus / Replication Machinery */}
              <circle
                cx="470"
                cy="218"
                r="48"
                fill="#11172B"
                fillOpacity="0.55"
                stroke={activeStep >= 4 ? '#A78BFA' : '#42D6C5'}
                strokeOpacity={activeStep >= 4 ? 0.7 : 0.3}
                strokeWidth="1.5"
                strokeDasharray={activeStep === 5 ? '5 4' : 'none'}
              />
              <text
                x="470"
                y="222"
                textAnchor="middle"
                fill="#AAB2C5"
                fontSize="10"
                fontFamily="IBM Plex Mono, monospace"
              >
                Host Cell Machinery
              </text>

              {/* Cell Membrane (Phospholipid-inspired double arc) */}
              <path
                d={
                  activeStep === 3
                    ? 'M 248 16 Q 243 92 248 134 Q 272 162 248 190 Q 243 242 248 296'
                    : activeStep === 5
                    ? 'M 248 16 Q 226 85 244 150 Q 224 220 248 296'
                    : 'M 248 16 Q 238 155 248 296'
                }
                fill="none"
                stroke={activeStep === 5 ? '#F87171' : '#42D6C5'}
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray={activeStep === 5 ? '10 7' : 'none'}
              />
              <text
                x="212"
                y="296"
                fill="#42D6C5"
                fontSize="10.5"
                fontFamily="IBM Plex Mono, monospace"
                textAnchor="end"
              >
                Cell Membrane
              </text>

              {/* Specific Receptor Sites on Cell Membrane */}
              {[95, 165, 235].map((ry, idx) => {
                const isBound = idx === 1 && activeStep >= 2;
                return (
                  <g key={`receptor-${ry}`} transform={`translate(242, ${ry})`}>
                    <path
                      d="M 4 -8 L -10 -8 L -14 -3 M 4 8 L -10 8 L -14 3"
                      fill="none"
                      stroke={isBound ? '#42D6C5' : '#8BE5E5'}
                      strokeWidth={isBound ? 3 : 2.2}
                      strokeLinecap="round"
                    />
                  </g>
                );
              })}
              <text x="155" y="254" fill="#8BE5E5" fontSize="10" fontFamily="IBM Plex Mono, monospace">
                Surface Receptor
              </text>
              <line
                x1="212"
                y1="246"
                x2="228"
                y2="238"
                stroke="#8BE5E5"
                strokeOpacity="0.6"
                strokeWidth="1"
              />

              {/* Primary Animated Virus Particle */}
              <motion.g
                animate={{ x: virusX, y: virusY }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              >
                {renderVirion(0, 0, 1, 'primary', activeStep === 5)}
              </motion.g>

              {/* Step 1: Approach Arrow */}
              {activeStep === 1 && (
                <g>
                  <line
                    x1="146"
                    y1="130"
                    x2="205"
                    y2="152"
                    stroke="#8BE5E5"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />
                  <text x="58" y="176" fill="#D8C9FF" fontSize="10.5" fontFamily="IBM Plex Mono, monospace">
                    Spike Protein
                  </text>
                </g>
              )}

              {/* Step 2: Biochemical Binding Indicator */}
              {activeStep === 2 && (
                <g>
                  <circle
                    cx="236"
                    cy="158"
                    r="16"
                    fill="none"
                    stroke="#42D6C5"
                    strokeWidth="1.5"
                    strokeDasharray="3 3"
                  />
                  <text x="64" y="108" fill="#42D6C5" fontSize="11" fontFamily="IBM Plex Mono, monospace">
                    Biochemical Attachment
                  </text>
                </g>
              )}

              {/* Step 4 & 5: Replicated Viral Copies inside the cell */}
              {activeStep >= 4 && (
                <g>
                  <motion.g
                    initial={{ opacity: 0, scale: 0.4 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4 }}
                  >
                    {renderVirion(335, 92, 0.72, 'copy-1', activeStep === 5)}
                    {renderVirion(465, 98, 0.76, 'copy-2', activeStep === 5)}
                    {renderVirion(360, 238, 0.72, 'copy-3', activeStep === 5)}
                  </motion.g>
                  {activeStep === 5 && (
                    <motion.g
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.4 }}
                    >
                      {renderVirion(290, 200, 0.68, 'copy-4', true)}
                      {renderVirion(512, 148, 0.68, 'copy-5', true)}
                      <text
                        x="306"
                        y="282"
                        fill="#FCA5A5"
                        fontSize="11"
                        fontFamily="IBM Plex Mono, monospace"
                      >
                        Cellular Damage & Membrane Stress
                      </text>
                    </motion.g>
                  )}
                </g>
              )}
            </svg>
          </div>

          {/* Step Scrubber Bar */}
          <div className="mt-4 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setActiveStep((s) => Math.max(1, s - 1));
              }}
              disabled={activeStep === 1}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md text-xs font-medium border border-[#AAB2C5]/20 text-[#F7F8FC] disabled:opacity-40 hover:border-[#42D6C5]/50 transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              Previous Stage
            </button>

            <div className="flex items-center gap-1.5" role="tablist" aria-label="Viral entry stages">
              {VIRAL_ENTRY_STEPS.map((s) => (
                <button
                  key={s.step}
                  type="button"
                  role="tab"
                  aria-selected={activeStep === s.step}
                  onClick={() => {
                    setIsPlaying(false);
                    setActiveStep(s.step);
                  }}
                  className={`h-8 w-8 rounded-md text-xs font-mono tabular-nums transition-colors cursor-pointer ${
                    activeStep === s.step
                      ? 'bg-[#42D6C5] text-[#11172B] font-semibold'
                      : 'bg-[#292044] text-[#AAB2C5] hover:text-[#F7F8FC]'
                  }`}
                >
                  0{s.step}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setActiveStep((s) => Math.min(5, s + 1));
              }}
              disabled={activeStep === 5}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md text-xs font-medium border border-[#AAB2C5]/20 text-[#F7F8FC] disabled:opacity-40 hover:border-[#42D6C5]/50 transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              Next Stage
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Step-by-Step Scientific Explanation Deck (Right / Bottom) */}
        <div className="lg:col-span-5 p-6 flex flex-col justify-between gap-6">
          <div>
            <h3 className="text-xl font-semibold text-[#F7F8FC] mb-2">
              0{current.step}. {current.title}
            </h3>
            <p className="text-base text-[#8BE5E5] font-medium mb-3">{current.summary}</p>
            <p className="text-sm text-[#AAB2C5] leading-relaxed">{current.mechanismDetail}</p>
          </div>

          {/* All 5 steps compact interactive timeline */}
          <div className="space-y-2 border-t border-[#AAB2C5]/12 pt-4">
            {VIRAL_ENTRY_STEPS.map((item) => {
              const isSelected = item.step === activeStep;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    setActiveStep(item.step);
                  }}
                  className={`w-full text-left px-3.5 py-2.5 rounded-lg border transition-colors flex items-start gap-3 cursor-pointer ${
                    isSelected
                      ? 'bg-[#292044]/90 border-[#42D6C5]/50 text-[#F7F8FC]'
                      : 'bg-transparent border-transparent hover:bg-[#292044]/40 text-[#AAB2C5]'
                  }`}
                >
                  <span
                    className={`font-mono text-xs tabular-nums pt-0.5 ${
                      isSelected ? 'text-[#42D6C5]' : 'text-[#AAB2C5]/70'
                    }`}
                  >
                    0{item.step}
                  </span>
                  <span className="text-sm font-medium leading-snug">{item.title}</span>
                </button>
              );
            })}
          </div>

          <div className="rounded-lg border border-[#A78BFA]/25 bg-[#292044]/45 p-3.5">
            <p className="text-xs font-mono text-[#A78BFA] mb-1">Scientific Clarification</p>
            <p className="text-xs text-[#AAB2C5] leading-relaxed">
              Entry is receptor-mediated: the viral spike protein binds biochemically to specific
              surface receptors on the cell membrane, triggering entry into the cell.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
