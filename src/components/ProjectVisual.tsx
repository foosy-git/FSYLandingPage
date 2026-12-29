import type { ProjectVisualKey } from '../data/projects';

interface ProjectVisualProps {
  visual: ProjectVisualKey;
  title: string;
}

export function ProjectVisual({ visual, title }: ProjectVisualProps) {
  if (visual === 'batchvision') {
    return (
      <div
        className="relative aspect-[16/10] w-full overflow-clip rounded-xl border border-metal-hairline bg-[#F4F7FB] p-4 sm:p-5 flex flex-col justify-between"
        aria-hidden="true"
      >
        <div className="flex items-center justify-between gap-2 border-b border-metal-hairline/90 pb-2.5">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-water-abyss text-sky-300">
              <svg viewBox="0 0 16 16" className="w-3 h-3 fill-none stroke-current" strokeWidth="1.6">
                <path d="M6 2h4M7 2v3.5L3.5 12.5A1 1 0 0 0 4.4 14h7.2a1 1 0 0 0 .9-1.5L9 5.5V2" />
              </svg>
            </span>
            <span className="font-display text-xs font-bold tracking-tight text-water-abyss">
              Batch Vision · 100,000 L Suite
            </span>
          </div>
          <span className="rounded-full bg-water-abyss px-2 py-0.5 font-mono text-[10px] font-semibold text-sky-300">
            Stage 3 CPV
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2 my-2.5">
          <div className="rounded-lg bg-white p-2 border border-metal-hairline/80">
            <div className="text-[9px] uppercase tracking-wider text-metal-steel font-semibold">
              Raman PAT RFT
            </div>
            <div className="font-mono text-xs font-bold text-[#0D9488] mt-0.5">100%</div>
            <div className="text-[9px] text-metal-steel">Ppk = 1.05</div>
          </div>
          <div className="rounded-lg bg-white p-2 border border-metal-hairline/80">
            <div className="text-[9px] uppercase tracking-wider text-metal-steel font-semibold">
              Golden Titer
            </div>
            <div className="font-mono text-xs font-bold text-water-abyss mt-0.5">29.4 g/L</div>
            <div className="text-[9px] text-water-ocean font-medium">+36.7% vs Op</div>
          </div>
          <div className="rounded-lg bg-white p-2 border border-metal-hairline/80">
            <div className="text-[9px] uppercase tracking-wider text-metal-steel font-semibold">
              MSPC Alert
            </div>
            <div className="font-mono text-xs font-bold text-[#E11D48] mt-0.5">B092 · ±3σ</div>
            <div className="text-[9px] text-metal-steel">pH 74.4% RC</div>
          </div>
        </div>

        <div className="rounded-lg bg-white/95 border border-metal-hairline/80 px-2.5 py-2">
          <div className="flex items-center justify-between text-[9px] font-medium text-metal-steel mb-1">
            <span>Golden Batch Envelope (±2σ / ±3σ)</span>
            <span className="text-[#E11D48] font-semibold">Fault Window</span>
          </div>
          <svg viewBox="0 0 340 76" className="w-full h-auto block" fill="none">
            <rect x="190" y="4" width="96" height="66" rx="3" fill="#E11D48" fillOpacity="0.09" />
            <line x1="0" y1="54" x2="340" y2="54" stroke="#E11D48" strokeOpacity="0.45" strokeWidth="1" strokeDasharray="3 3" />
            <path
              d="M4 66 C 60 62, 120 44, 185 26 C 240 12, 290 10, 336 8 L 336 32 C 290 34, 240 37, 185 48 C 120 60, 60 70, 4 72 Z"
              fill="#64748B"
              fillOpacity="0.13"
            />
            <path
              d="M4 67 C 60 64, 120 48, 185 31 C 240 17, 290 15, 336 13 L 336 27 C 290 29, 240 31, 185 43 C 120 56, 60 68, 4 70 Z"
              fill="#0284C7"
              fillOpacity="0.18"
            />
            <path
              d="M4 68 C 60 66, 120 52, 185 37 C 240 24, 290 22, 336 20"
              stroke="#0E5A8A"
              strokeWidth="1.6"
              strokeDasharray="4 3"
              strokeLinecap="round"
            />
            <path
              d="M4 68 C 60 66, 120 52, 185 38 C 212 36, 238 49, 272 56 C 300 61, 318 60, 336 62"
              stroke="#E11D48"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <circle cx="96" cy="57" r="3" fill="#D97706" stroke="#FFFFFF" strokeWidth="1" />
            <circle cx="185" cy="38" r="3" fill="#D97706" stroke="#FFFFFF" strokeWidth="1" />
            <circle cx="268" cy="55" r="3.2" fill="#D97706" stroke="#FFFFFF" strokeWidth="1" />
            <circle cx="332" cy="61" r="3.2" fill="#E11D48" stroke="#FFFFFF" strokeWidth="1.2" />
          </svg>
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

  if (visual === 'foodchooser') {
    return (
      <div
        className="relative aspect-[16/7] w-full overflow-clip rounded-lg border border-metal-hairline bg-metal-canvas px-4 py-3 flex items-center justify-between gap-3"
        aria-hidden="true"
      >
        <div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-metal-steel font-semibold">
            Singapore Meal Picker
          </div>
          <div className="font-display text-base font-bold text-water-abyss mt-0.5">
            Chicken Rice · Laksa · Bak Chor Mee
          </div>
        </div>
        <span className="shrink-0 rounded-full bg-water-abyss text-metal-canvas px-3 py-1 text-[11px] font-semibold">
          Decide Now
        </span>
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
