import React, { useState } from 'react';
import { motion } from 'motion/react';

interface LayerInfo {
  id: string;
  label: string;
  summary: string;
}

const LAYERS: LayerInfo[] = [
  {
    id: 'epithelial',
    label: 'Specialized Tissue Cells',
    summary:
      'Self-organized human cells arranged in three dimensions to mimic the cellular organization of an organ.',
  },
  {
    id: 'lumen',
    label: 'Internal 3D Structure',
    summary:
      'Unlike flat 2D cell layers in a dish, organoids develop curved chambers and layered 3D architecture.',
  },
  {
    id: 'matrix',
    label: 'Laboratory Support Matrix',
    summary:
      'Nutrient-rich gel environment that supports 3D cell growth from stem cells or adult tissue cells.',
  },
];

export const HeroOrganoid3D: React.FC = () => {
  const [selectedLayer, setSelectedLayer] = useState<string>('epithelial');
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const activeLayer = LAYERS.find((l) => l.id === selectedLayer) || LAYERS[0];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -ny * 10, y: nx * 12 });
  };

  return (
    <div className="flex flex-col justify-between h-full rounded-xl border border-[#AAB2C5]/15 bg-[#161E38]/80 p-6">
      <div className="flex items-center justify-between gap-4 border-b border-[#AAB2C5]/12 pb-3">
        <span className="text-xs font-mono text-[#8BE5E5] tracking-wide">
          3D Laboratory Organoid Specimen
        </span>
        <span className="text-xs font-mono text-[#AAB2C5]">Interactive Cross-Section</span>
      </div>

      {/* Interactive 3D Organoid Viewport */}
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setTilt({ x: 0, y: 0 })}
        className="relative my-5 flex items-center justify-center min-h-[290px] sm:min-h-[330px]"
        style={{ perspective: '900px' }}
      >
        <motion.div
          animate={{ rotateX: tilt.x, rotateY: tilt.y }}
          transition={{ type: 'spring', stiffness: 120, damping: 18 }}
          className="relative w-full max-w-[340px] aspect-square flex items-center justify-center"
        >
          <svg
            viewBox="0 0 360 360"
            className="w-full h-full overflow-visible"
            role="img"
            aria-label="Interactive 3D illustration of a human organoid grown in laboratory matrix"
          >
            <defs>
              <radialGradient id="heroGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#42D6C5" stopOpacity="0.24" />
                <stop offset="55%" stopColor="#A78BFA" stopOpacity="0.1" />
                <stop offset="100%" stopColor="#11172B" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="matrixOrb" cx="38%" cy="34%" r="65%">
                <stop offset="0%" stopColor="#292044" stopOpacity="0.92" />
                <stop offset="65%" stopColor="#182240" stopOpacity="0.88" />
                <stop offset="100%" stopColor="#11172B" stopOpacity="0.95" />
              </radialGradient>
              <radialGradient id="lumenGrad" cx="42%" cy="38%" r="60%">
                <stop offset="0%" stopColor="#8BE5E5" stopOpacity="0.35" />
                <stop offset="60%" stopColor="#42D6C5" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#292044" stopOpacity="0.7" />
              </radialGradient>
              <radialGradient id="cellSphere" cx="32%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#8BE5E5" />
                <stop offset="55%" stopColor="#42D6C5" />
                <stop offset="100%" stopColor="#195962" />
              </radialGradient>
              <radialGradient id="cellPurple" cx="32%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#D8C9FF" />
                <stop offset="55%" stopColor="#A78BFA" />
                <stop offset="100%" stopColor="#3B2D66" />
              </radialGradient>
            </defs>

            {/* Ambient field */}
            <circle cx="180" cy="180" r="172" fill="url(#heroGlow)" />

            {/* Outer coordinate ring */}
            <circle
              cx="180"
              cy="180"
              r="152"
              fill="none"
              stroke="#AAB2C5"
              strokeOpacity="0.16"
              strokeDasharray="3 6"
            />

            {/* Laboratory support matrix droplet */}
            <g
              onClick={() => setSelectedLayer('matrix')}
              className="cursor-pointer"
            >
              <circle
                cx="180"
                cy="180"
                r="130"
                fill="url(#matrixOrb)"
                stroke={selectedLayer === 'matrix' ? '#42D6C5' : '#8BE5E5'}
                strokeOpacity={selectedLayer === 'matrix' ? 0.9 : 0.25}
                strokeWidth={selectedLayer === 'matrix' ? 2 : 1}
              />
            </g>

            {/* Outer ring of 3D cellular spheres */}
            <g
              onClick={() => setSelectedLayer('epithelial')}
              className="cursor-pointer"
            >
              {Array.from({ length: 16 }).map((_, i) => {
                const angle = (i * Math.PI * 2) / 16;
                const rx = 180 + Math.cos(angle) * 90;
                const ry = 180 + Math.sin(angle) * 86;
                const isAlt = i % 3 === 0;
                return (
                  <g key={`outer-${i}`}>
                    <circle
                      cx={rx}
                      cy={ry}
                      r={isAlt ? 15 : 13.5}
                      fill={isAlt ? 'url(#cellPurple)' : 'url(#cellSphere)'}
                      stroke={selectedLayer === 'epithelial' ? '#F7F8FC' : '#11172B'}
                      strokeOpacity={selectedLayer === 'epithelial' ? 0.55 : 0.6}
                      strokeWidth="1.2"
                    />
                    <circle
                      cx={rx - 3}
                      cy={ry - 3}
                      r="3.2"
                      fill="#11172B"
                      fillOpacity="0.45"
                    />
                  </g>
                );
              })}

              {/* Budding crypt lobes for realistic organoid morphology */}
              {[
                { cx: 92, cy: 132, r: 16 },
                { cx: 268, cy: 136, r: 15 },
                { cx: 118, cy: 256, r: 15 },
                { cx: 250, cy: 244, r: 16 },
              ].map((bud, idx) => (
                <circle
                  key={`bud-${idx}`}
                  cx={bud.cx}
                  cy={bud.cy}
                  r={bud.r}
                  fill={idx % 2 === 0 ? 'url(#cellSphere)' : 'url(#cellPurple)'}
                  stroke="#F7F8FC"
                  strokeOpacity="0.28"
                  strokeWidth="1"
                />
              ))}
            </g>

            {/* Internal 3D Lumen Chamber */}
            <g
              onClick={() => setSelectedLayer('lumen')}
              className="cursor-pointer"
            >
              <circle
                cx="180"
                cy="180"
                r="62"
                fill="url(#lumenGrad)"
                stroke={selectedLayer === 'lumen' ? '#8BE5E5' : '#42D6C5'}
                strokeWidth={selectedLayer === 'lumen' ? 2.2 : 1.2}
                strokeOpacity={selectedLayer === 'lumen' ? 0.95 : 0.45}
              />
              {/* Inner cellular fold lines */}
              <path
                d="M 142 168 Q 180 140 218 168 Q 204 214 180 218 Q 152 212 142 168 Z"
                fill="none"
                stroke="#8BE5E5"
                strokeOpacity="0.35"
                strokeWidth="1.2"
              />
              {/* Subtle floating internal cell markers */}
              <circle cx="164" cy="175" r="4" fill="#8BE5E5" fillOpacity="0.6" />
              <circle cx="195" cy="188" r="3" fill="#A78BFA" fillOpacity="0.65" />
              <circle cx="180" cy="160" r="2.5" fill="#42D6C5" fillOpacity="0.7" />
            </g>

            {/* Rotating subtle viral observation orbit */}
            <motion.g
              animate={{ rotate: 360 }}
              transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
              style={{ transformOrigin: '180px 180px' }}
            >
              <circle cx="304" cy="126" r="5" fill="#A78BFA" fillOpacity="0.85" />
              <circle cx="66" cy="232" r="4" fill="#42D6C5" fillOpacity="0.85" />
            </motion.g>
          </svg>
        </motion.div>
      </div>

      {/* Interactive Layer Switcher */}
      <div className="space-y-3 border-t border-[#AAB2C5]/12 pt-4">
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Organoid structural layers">
          {LAYERS.map((layer) => {
            const active = layer.id === selectedLayer;
            return (
              <button
                key={layer.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedLayer(layer.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#42D6C5] text-[#11172B] font-semibold'
                    : 'bg-[#292044]/80 text-[#AAB2C5] hover:text-[#F7F8FC] border border-[#AAB2C5]/15'
                }`}
              >
                {layer.label}
              </button>
            );
          })}
        </div>
        <p className="text-sm text-[#AAB2C5] leading-relaxed min-h-[42px]">{activeLayer.summary}</p>
      </div>
    </div>
  );
};
