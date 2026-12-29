import type { ProjectVisualKey } from '../data/projects';

interface ProjectVisualProps {
  visual: ProjectVisualKey;
  title: string;
}

export function ProjectVisual({ visual, title }: ProjectVisualProps) {
  if (visual === 'batchvision') {
    return (
      <div
        className="relative aspect-[16/10] w-full overflow-clip rounded-xl border border-metal-hairline bg-gradient-to-b from-[#0B192C] via-[#0F223B] to-[#132B47] p-3.5 sm:p-4 flex flex-col justify-between text-white"
        aria-hidden="true"
      >
        {/* Top Digital Twin Header */}
        <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-teal-400" />
            <span className="font-display text-[11px] font-bold tracking-tight text-white">
              R-201 Bioprocess Digital Twin · 100,000 L
            </span>
          </div>
          <span className="rounded-full bg-sky-400/15 px-2 py-0.5 font-mono text-[9px] font-semibold text-sky-200 border border-sky-300/25">
            Open-Source IndPenSim
          </span>
        </div>

        {/* Interactive-Style P&ID Bioreactor Schematic SVG */}
        <svg viewBox="0 0 380 154" className="w-full h-auto block my-1" fill="none">
          <defs>
            <linearGradient id="brothGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.42" />
              <stop offset="55%" stopColor="#0D9488" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#0E5A8A" stopOpacity="0.72" />
            </linearGradient>
            <linearGradient id="vesselSteel" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#94A3B8" stopOpacity="0.28" />
              <stop offset="45%" stopColor="#E2E8F0" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#94A3B8" stopOpacity="0.26" />
            </linearGradient>
          </defs>

          {/* Subtle Blueprint Grid */}
          <path
            d="M0 38H380M0 76H380M0 114H380M76 0V154M152 0V154M228 0V154M304 0V154"
            stroke="#94A3B8"
            strokeOpacity="0.08"
            strokeWidth="0.75"
          />

          {/* LEFT SKIDS: T-101 Sugar Feed, T-103 Acid/Base, C-101 Air Skid */}
          {/* T-101 Sugar Feed Tank */}
          <rect x="14" y="16" width="48" height="28" rx="5" fill="#173252" stroke="#64748B" strokeWidth="1.2" />
          <text x="38" y="28" textAnchor="middle" fill="#E2E8F0" fontSize="8" fontWeight="700" fontFamily="monospace">T-101</text>
          <text x="38" y="38" textAnchor="middle" fill="#94A3B8" fontSize="6.5" fontFamily="sans-serif">Sugar Feed</text>
          <path d="M62 30 H 118 V 44 H 148" stroke="#38BDF8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          {/* Control valve symbol on T-101 line */}
          <polygon points="86,26 94,30 86,34" fill="#0B192C" stroke="#38BDF8" strokeWidth="1.1" />
          <polygon points="102,26 94,30 102,34" fill="#0B192C" stroke="#38BDF8" strokeWidth="1.1" />

          {/* T-103 Acid/Base */}
          <rect x="14" y="60" width="48" height="28" rx="5" fill="#173252" stroke="#64748B" strokeWidth="1.2" />
          <text x="38" y="72" textAnchor="middle" fill="#E2E8F0" fontSize="8" fontWeight="700" fontFamily="monospace">T-103</text>
          <text x="38" y="82" textAnchor="middle" fill="#94A3B8" fontSize="6.5" fontFamily="sans-serif">Acid / Base</text>
          <path d="M62 74 H 144" stroke="#94A3B8" strokeWidth="1.3" strokeDasharray="3 2" />

          {/* C-101 Air Sparger Skid */}
          <rect x="14" y="106" width="48" height="28" rx="5" fill="#173252" stroke="#64748B" strokeWidth="1.2" />
          <text x="38" y="118" textAnchor="middle" fill="#E2E8F0" fontSize="8" fontWeight="700" fontFamily="monospace">C-101</text>
          <text x="38" y="128" textAnchor="middle" fill="#94A3B8" fontSize="6.5" fontFamily="sans-serif">Air Skid</text>
          <path d="M62 120 H 158 V 115" stroke="#2DD4BF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />

          {/* CENTERPIECE: R-201 100 m³ Bioreactor Vessel */}
          {/* Agitator Motor M-201 */}
          <rect x="176" y="8" width="28" height="15" rx="3" fill="#1E3A5F" stroke="#CBD5E1" strokeWidth="1.2" />
          <text x="190" y="18.5" textAnchor="middle" fill="#F8FAFC" fontSize="7" fontWeight="700" fontFamily="monospace">M-201</text>
          {/* Vessel Cooling Jacket Outline */}
          <rect x="141" y="54" width="98" height="68" rx="14" fill="none" stroke="#38BDF8" strokeOpacity="0.45" strokeWidth="1.3" strokeDasharray="4 3" />
          {/* Main Steel Tank Body */}
          <rect x="147" y="34" width="86" height="96" rx="22" fill="url(#vesselSteel)" stroke="#CBD5E1" strokeWidth="1.8" />
          {/* Broth Liquid Fill */}
          <path
            d="M149 62 Q 169 57, 190 62 T 231 62 L 231 108 A 20 20 0 0 1 211 128 L 169 128 A 20 20 0 0 1 149 108 Z"
            fill="url(#brothGrad)"
          />
          {/* Agitator Shaft & Dual Rushton Impellers */}
          <line x1="190" y1="23" x2="190" y2="112" stroke="#E2E8F0" strokeWidth="1.8" />
          <rect x="169" y="76" width="42" height="4.5" rx="2" fill="#E2E8F0" />
          <rect x="172" y="99" width="36" height="4.5" rx="2" fill="#E2E8F0" />
          {/* Sparger Ring & Rising O2 Bubbles */}
          <line x1="168" y1="117" x2="212" y2="117" stroke="#2DD4BF" strokeWidth="2" strokeLinecap="round" />
          <circle cx="174" cy="109" r="1.8" fill="#5EEAD4" fillOpacity="0.85" />
          <circle cx="183" cy="91" r="2.1" fill="#5EEAD4" fillOpacity="0.7" />
          <circle cx="199" cy="87" r="1.6" fill="#5EEAD4" fillOpacity="0.8" />
          <circle cx="206" cy="107" r="2" fill="#5EEAD4" fillOpacity="0.75" />
          <circle cx="194" cy="70" r="1.5" fill="#7DD3FC" fillOpacity="0.85" />
          {/* Vessel Tag */}
          <text x="190" y="51" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="700" fontFamily="monospace">R-201</text>

          {/* RIGHT SIDE: PAT / Off-Gas Analyzer, Live Sensor Callouts, T-401 Harvest */}
          {/* Off-Gas PAT Line */}
          <path d="M214 35 V 22 H 274" stroke="#A7F3D0" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="274" y="10" width="92" height="30" rx="5" fill="#132F4C" stroke="#2DD4BF" strokeWidth="1.2" />
          <text x="282" y="22" fill="#5EEAD4" fontSize="7.5" fontWeight="700" fontFamily="monospace">PAT-201 · RAMAN</text>
          <text x="282" y="33" fill="#F8FAFC" fontSize="8" fontWeight="700" fontFamily="monospace">Titer 29.4 g/L</text>

          {/* Live Sensor Probe Callout: AE-201 pH Alert */}
          <line x1="233" y1="74" x2="274" y2="66" stroke="#FB7185" strokeWidth="1.2" />
          <circle cx="233" cy="74" r="3" fill="#E11D48" stroke="#FFFFFF" strokeWidth="1" />
          <rect x="274" y="51" width="92" height="30" rx="5" fill="#2A1625" stroke="#FB7185" strokeWidth="1.2" />
          <text x="282" y="63" fill="#FDA4AF" fontSize="7.5" fontWeight="700" fontFamily="monospace">AE-201 · BROTH pH</text>
          <text x="282" y="74" fill="#FFFFFF" fontSize="7.8" fontWeight="700" fontFamily="monospace">5.48 pH  ±3σ Alert</text>

          {/* Live Sensor Probe Callout: DO2 & Temp */}
          <line x1="233" y1="98" x2="274" y2="100" stroke="#38BDF8" strokeWidth="1.2" />
          <circle cx="233" cy="98" r="2.8" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="1" />
          <rect x="274" y="88" width="92" height="24" rx="5" fill="#132F4C" stroke="#38BDF8" strokeOpacity="0.65" strokeWidth="1.1" />
          <text x="282" y="103" fill="#E0F2FE" fontSize="7.5" fontWeight="700" fontFamily="monospace">TE-201 · 298.1 K</text>

          {/* Harvest Outlet to T-401 */}
          <path d="M190 130 V 142 H 274" stroke="#CBD5E1" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="274" y="122" width="92" height="24" rx="5" fill="#173252" stroke="#94A3B8" strokeWidth="1.2" />
          <text x="320" y="137" textAnchor="middle" fill="#E2E8F0" fontSize="7.8" fontWeight="700" fontFamily="monospace">T-401 HARVEST →</text>
        </svg>

        {/* Bottom Telemetry Strip */}
        <div className="flex items-center justify-between gap-2 border-t border-white/10 pt-2 font-mono text-[9.5px] text-slate-300">
          <span className="text-teal-300 font-semibold">100 Batches · Live Replay</span>
          <span>Stage 3 CPV · PCA T² / SPE</span>
        </div>
      </div>
    );
  }

  if (visual === 'dataviz') {
    return (
      <div
        className="relative aspect-[16/10] w-full overflow-clip rounded-xl border border-metal-hairline bg-[#F3F6FA] p-4 sm:p-5 flex flex-col justify-between"
        aria-hidden="true"
      >
        <div className="flex items-center justify-between gap-2 border-b border-metal-hairline pb-2.5">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-water-ocean" />
            <span className="font-display text-xs font-bold tracking-tight text-water-abyss">
              SG DataViz · National Trends
            </span>
          </div>
          <span className="rounded-full bg-white px-2 py-0.5 font-mono text-[10px] font-medium text-metal-steel border border-metal-hairline">
            7 Domains
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2 my-3">
          <div className="rounded-lg bg-white p-2.5 border border-metal-hairline/80">
            <div className="text-[10px] uppercase tracking-wider text-metal-steel">Housing</div>
            <div className="font-display text-sm font-bold text-water-abyss mt-0.5">HDB Index</div>
            <div className="font-mono text-[10px] font-semibold text-water-ocean mt-0.5">+4.8% YoY</div>
          </div>
          <div className="rounded-lg bg-white p-2.5 border border-metal-hairline/80">
            <div className="text-[10px] uppercase tracking-wider text-metal-steel">Transport</div>
            <div className="font-display text-sm font-bold text-water-abyss mt-0.5">COE &amp; Rail</div>
            <div className="font-mono text-[10px] font-medium text-metal-steel mt-0.5">2000–2026</div>
          </div>
          <div className="rounded-lg bg-white p-2.5 border border-metal-hairline/80">
            <div className="text-[10px] uppercase tracking-wider text-metal-steel">Economy</div>
            <div className="font-display text-sm font-bold text-water-abyss mt-0.5">Macro KPIs</div>
            <div className="font-mono text-[10px] font-semibold text-water-current mt-0.5">Live Series</div>
          </div>
        </div>

        <svg viewBox="0 0 360 96" className="w-full h-auto block" fill="none">
          <defs>
            <linearGradient id="dvWaterArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0E5A8A" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#0E5A8A" stopOpacity="0.01" />
            </linearGradient>
          </defs>
          <line x1="0" y1="24" x2="360" y2="24" stroke="#0B192C" strokeOpacity="0.08" strokeDasharray="3 4" />
          <line x1="0" y1="54" x2="360" y2="54" stroke="#0B192C" strokeOpacity="0.08" strokeDasharray="3 4" />
          <line x1="0" y1="84" x2="360" y2="84" stroke="#0B192C" strokeOpacity="0.14" />
          <path
            d="M4 76 C 42 72, 68 62, 102 58 C 138 54, 165 65, 200 46 C 235 28, 272 34, 308 18 C 328 11, 344 13, 356 9 L 356 84 L 4 84 Z"
            fill="url(#dvWaterArea)"
          />
          <path
            d="M4 76 C 42 72, 68 62, 102 58 C 138 54, 165 65, 200 46 C 235 28, 272 34, 308 18 C 328 11, 344 13, 356 9"
            stroke="#0B192C"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M4 80 C 52 78, 96 71, 144 68 C 194 64, 240 52, 294 45 C 322 41, 340 37, 356 34"
            stroke="#0284C7"
            strokeWidth="1.8"
            strokeDasharray="4 4"
            strokeLinecap="round"
          />
          <circle cx="308" cy="18" r="4.5" fill="#F7F9FC" stroke="#0B192C" strokeWidth="2.2" />
        </svg>
      </div>
    );
  }

  if (visual === 'nearby') {
    return (
      <div
        className="relative aspect-[16/10] w-full overflow-clip rounded-xl border border-metal-hairline bg-[#F1F5F9] p-4 sm:p-5 flex flex-col justify-between"
        aria-hidden="true"
      >
        <div className="flex items-center justify-between gap-2 relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 border border-metal-hairline shadow-sm">
            <span className="h-2 w-2 rounded-full bg-water-current" />
            <span className="text-[11px] font-semibold text-water-abyss">Postal · 10 min walk</span>
          </div>
          <div className="rounded-lg bg-water-abyss text-metal-canvas px-2.5 py-1 text-right border border-metal-silver/20">
            <div className="text-[9px] uppercase tracking-wider text-slate-300">Walkability</div>
            <div className="font-mono text-xs font-bold leading-tight text-sky-300">92 / 100</div>
          </div>
        </div>

        <svg viewBox="0 0 360 150" className="w-full h-auto block my-1" fill="none">
          {/* Stylized Singapore urban grid & waterways */}
          <path d="M12 118 Q 108 92, 194 114 T 350 76" stroke="#CBD5E1" strokeWidth="7" strokeLinecap="round" strokeOpacity="0.8" />
          <path d="M44 18 Q 134 62, 180 78 T 326 132" stroke="#CBD5E1" strokeWidth="4.5" strokeLinecap="round" strokeOpacity="0.65" />
          <path d="M90 142 L 180 78 L 258 22" stroke="#0B192C" strokeOpacity="0.1" strokeWidth="1.5" />

          {/* 2km Steel/Slate Primary School Priority Ring */}
          <circle
            cx="180"
            cy="78"
            r="64"
            fill="#94A3B8"
            fillOpacity="0.1"
            stroke="#475569"
            strokeOpacity="0.55"
            strokeWidth="1.5"
            strokeDasharray="5 5"
          />
          {/* 1km Cerulean Water Priority Ring */}
          <circle
            cx="180"
            cy="78"
            r="38"
            fill="#0284C7"
            fillOpacity="0.1"
            stroke="#0E5A8A"
            strokeOpacity="0.8"
            strokeWidth="1.8"
            strokeDasharray="4 3"
          />

          {/* Amenity markers */}
          <g>
            <circle cx="152" cy="58" r="5" fill="#0E5A8A" />
            <circle cx="209" cy="64" r="5" fill="#0284C7" />
            <circle cx="196" cy="102" r="5" fill="#0D9488" />
            <circle cx="132" cy="96" r="4.5" fill="#475569" />
            <circle cx="228" cy="92" r="4.5" fill="#0B192C" />
          </g>

          {/* Beacon pin */}
          <circle cx="180" cy="78" r="14" fill="#0284C7" fillOpacity="0.22" className="beacon-ring" />
          <circle cx="180" cy="78" r="6" fill="#0B192C" stroke="#FFFFFF" strokeWidth="2.5" />
        </svg>

        <div className="flex flex-wrap items-center gap-2 text-[10px] font-medium text-metal-steel">
          <span className="rounded-full bg-white px-2.5 py-0.5 border border-metal-hairline">
            1km MOE School Ring
          </span>
          <span className="rounded-full bg-white px-2.5 py-0.5 border border-metal-hairline">
            MRT · Hawkers · Parks
          </span>
        </div>
      </div>
    );
  }

  if (visual === 'tellmehow') {
    const shorts = [
      { label: 'Physics', headline: 'Why a raw egg refuses to stop', views: '30s' },
      { label: 'Biology', headline: 'Why one nostril shuts off', views: '1K+' },
      { label: 'Everyday', headline: 'Why ketchup locks, then floods', views: '30s' },
    ];
    return (
      <div
        className="relative aspect-[16/10] w-full overflow-clip rounded-xl border border-water-deep bg-gradient-to-br from-[#0B192C] via-[#102540] to-[#0E3A5C] p-4 sm:p-5 text-white flex flex-col justify-between"
        aria-hidden="true"
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-5 w-7 items-center justify-center rounded-md bg-sky-500 text-water-abyss">
              <svg viewBox="0 0 16 16" className="w-3 h-3 fill-current">
                <polygon points="5,3.5 12.5,8 5,12.5" />
              </svg>
            </span>
            <span className="font-display text-xs font-bold tracking-tight text-white">
              @TellMeHowLeh
            </span>
          </div>
          <span className="rounded-full bg-white/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-sky-200 border border-white/10">
            155+ Shorts · 11K+ Views
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2.5 my-2 flex-1 items-stretch">
          {shorts.map((item) => (
            <div
              key={item.headline}
              className="rounded-lg border border-slate-300/15 bg-white/5 p-2.5 flex flex-col justify-between"
            >
              <span className="font-mono text-[9px] uppercase tracking-wider text-sky-300 font-semibold">
                {item.label}
              </span>
              <p className="font-display text-[11px] leading-snug text-white font-semibold my-1.5">
                {item.headline}
              </p>
              <div className="flex items-center justify-between font-mono text-[9px] text-slate-300 pt-1 border-t border-white/10">
                <span>Short</span>
                <span>{item.views}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="text-[10px] text-slate-300 tracking-wide">
          Daily 30-second curiosity &amp; science explainers
        </div>
      </div>
    );
  }

  return (
    <div
      className="relative aspect-[16/10] w-full overflow-clip rounded-xl border border-metal-hairline bg-metal-mist p-5 flex items-end"
      aria-hidden="true"
    >
      <span className="font-display text-lg font-bold text-water-abyss">{title}</span>
    </div>
  );
}
