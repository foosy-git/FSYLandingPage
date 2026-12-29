import {
  Activity,
  Award,
  BarChart3,
  Globe,
  Layers,
  MapPin,
  PlayCircle,
  Sparkles,
} from 'lucide-react';
import type {
  PhilosophyIconKey,
  ProjectCategory,
  TimelineStageKey,
} from '../data/projects';

export function CategoryIcon({
  category,
  className = 'h-3.5 w-3.5',
}: {
  category: 'All' | ProjectCategory;
  className?: string;
}) {
  switch (category) {
    case 'All':
      return <Layers className={className} aria-hidden="true" />;
    case 'Biopharma & Industry 4.0':
      return <Activity className={className} aria-hidden="true" />;
    case 'Data & Analytics':
      return <BarChart3 className={className} aria-hidden="true" />;
    case 'Geospatial':
      return <MapPin className={className} aria-hidden="true" />;
    case 'Media & Education':
      return <PlayCircle className={className} aria-hidden="true" />;
  }
}

export function StatIcon({
  index,
  className = 'h-4 w-4',
}: {
  index: number;
  className?: string;
}) {
  if (index === 0) return <Award className={className} aria-hidden="true" />;
  if (index === 1) return <Globe className={className} aria-hidden="true" />;
  return <Sparkles className={className} aria-hidden="true" />;
}

/**
 * Option A Hero Centerpiece: Water & Metal 3D Isometric 4-layer artwork
 * paired with crisp floating layer callouts.
 */
export function HeroIsometricVisual() {
  return (
    <div className="relative overflow-clip rounded-2xl border border-metal-hairline bg-metal-surface p-2.5 sm:p-3 shadow-metal">
      <div className="relative overflow-clip rounded-xl bg-[#F4F7FB] aspect-[4/3]">
        <img
          src="/images/hero-isometric-gmp.jpg"
          alt="Water and Metal 3D isometric layered architecture illustrating four connected pillars: Biopharma Floor Operations, Quality Validation C&Q and CSV, Enterprise MES/SAP/DCS Digital Systems, and Industry 4.0 AI Analytics"
          width={1152}
          height={864}
          fetchPriority="high"
          className="h-full w-full object-cover block"
        />
        <div
          className="pointer-events-none absolute right-2.5 top-2.5 sm:right-3 sm:top-3 flex flex-col items-end gap-1.5"
          aria-hidden="true"
        >
          <span className="rounded-full bg-water-abyss/90 backdrop-blur px-2.5 py-1 font-mono text-[10px] sm:text-[11px] font-semibold text-sky-200 border border-white/15 shadow-sm">
            04 · Industry 4.0 &amp; AI
          </span>
          <span className="rounded-full bg-water-deep/90 backdrop-blur px-2.5 py-1 font-mono text-[10px] sm:text-[11px] font-semibold text-white border border-white/15 shadow-sm">
            03 · MES · SAP · DCS
          </span>
          <span className="rounded-full bg-white/92 backdrop-blur px-2.5 py-1 font-mono text-[10px] sm:text-[11px] font-semibold text-water-abyss border border-metal-hairline shadow-sm">
            02 · Quality C&amp;Q · CSV
          </span>
          <span className="rounded-full bg-white/92 backdrop-blur px-2.5 py-1 font-mono text-[10px] sm:text-[11px] font-semibold text-metal-steel border border-metal-hairline shadow-sm">
            01 · Biopharma Floor
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * Option A Visual Header Vignettes for the 4 Experience Roadmap cards.
 */
export function StageVisual({
  visualKey,
  current,
}: {
  visualKey: TimelineStageKey;
  current?: boolean;
}) {
  if (visualKey === 'operations') {
    return (
      <div className="relative aspect-[16/10] w-full overflow-clip bg-[#F4F7FB] border-b border-metal-hairline/70">
        <img
          src="/images/stage-ops-iso.jpg"
          alt="3D isometric stainless steel pharmaceutical bioreactor representing GMP operations and C&Q foundation"
          width={760}
          height={570}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover block"
        />
      </div>
    );
  }

  if (visualKey === 'industry40') {
    return (
      <div
        className="relative aspect-[16/10] w-full overflow-clip bg-gradient-to-br from-[#0B192C] via-[#122B4A] to-[#0E5A8A] p-4 flex items-center justify-center"
        aria-hidden="true"
      >
        <svg viewBox="0 0 180 100" className="w-40 h-24 block" fill="none">
          <defs>
            <linearGradient id="prismGlow" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#7DD3FC" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#0284C7" stopOpacity="0.18" />
            </linearGradient>
          </defs>
          <polygon
            points="90,10 124,48 90,88 56,48"
            fill="url(#prismGlow)"
            stroke="#7DD3FC"
            strokeWidth="1.8"
          />
          <polygon points="90,10 107,48 90,88 73,48" fill="#0284C7" fillOpacity="0.45" />
          <path
            d="M20 76 Q 55 68, 90 48 T 160 22"
            stroke="#E0F2FE"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="160" cy="22" r="4" fill="#38BDF8" />
          <circle cx="90" cy="48" r="3" fill="#FFFFFF" />
        </svg>
        {current && (
          <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1.5 rounded-full bg-sky-400/20 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-sky-200 border border-sky-300/30">
            <span className="h-1.5 w-1.5 rounded-full bg-sky-300" />
            Current
          </span>
        )}
      </div>
    );
  }

  if (visualKey === 'systems') {
    return (
      <div
        className="relative aspect-[16/10] w-full overflow-clip bg-gradient-to-br from-[#EEF2F7] to-[#DFECF8] border-b border-metal-hairline/70 p-4 flex items-center justify-center"
        aria-hidden="true"
      >
        <svg viewBox="0 0 180 100" className="w-40 h-24 block" fill="none">
          <rect x="18" y="34" width="38" height="32" rx="7" fill="#0B192C" />
          <rect x="71" y="18" width="38" height="64" rx="8" fill="#0E5A8A" />
          <rect x="124" y="34" width="38" height="32" rx="7" fill="#1E3A5F" />
          <path d="M56 50 H71 M109 50 H124" stroke="#0284C7" strokeWidth="3" strokeLinecap="round" />
          <circle cx="37" cy="50" r="3.5" fill="#7DD3FC" />
          <circle cx="90" cy="39" r="5" fill="#7DD3FC" />
          <rect x="80" y="54" width="20" height="4" rx="2" fill="#E0F2FE" />
          <rect x="83" y="63" width="14" height="3.5" rx="1.75" fill="#BAE6FD" fillOpacity="0.7" />
          <circle cx="143" cy="50" r="3.5" fill="#7DD3FC" />
        </svg>
      </div>
    );
  }

  // quality-validation
  return (
    <div
      className="relative aspect-[16/10] w-full overflow-clip bg-gradient-to-br from-[#F0F7FC] to-[#E1ECF7] border-b border-metal-hairline/70 p-4 flex items-center justify-center"
      aria-hidden="true"
    >
      <svg viewBox="0 0 180 100" className="w-40 h-24 block" fill="none">
        <rect x="42" y="16" width="64" height="70" rx="8" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
        <line x1="54" y1="34" x2="92" y2="34" stroke="#CBD5E1" strokeWidth="3" strokeLinecap="round" />
        <line x1="54" y1="47" x2="86" y2="47" stroke="#CBD5E1" strokeWidth="3" strokeLinecap="round" />
        <line x1="54" y1="60" x2="82" y2="60" stroke="#CBD5E1" strokeWidth="3" strokeLinecap="round" />
        <line x1="54" y1="73" x2="76" y2="73" stroke="#E2E8F0" strokeWidth="3" strokeLinecap="round" />
        <path
          d="M116 24 L144 34 V56 C144 71 132 82 116 88 C100 82 88 71 88 56 V34 Z"
          fill="#0B192C"
          stroke="#38BDF8"
          strokeWidth="1.8"
        />
        <path
          d="M105 55 L113 63 L128 47"
          stroke="#38BDF8"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

/**
 * Compact visual transformation micro-diagrams for Eliminate · Simplify · Automate.
 */
export function PhilosophyVisual({ icon }: { icon: PhilosophyIconKey }) {
  if (icon === 'eliminate') {
    return (
      <svg viewBox="0 0 220 72" className="mx-auto w-48 h-16 block" fill="none" aria-hidden="true">
        <path
          d="M20 22 C 60 58, 100 10, 140 50 C 165 65, 185 20, 200 36"
          stroke="#CBD5E1"
          strokeWidth="2"
          strokeDasharray="4 4"
        />
        <circle cx="70" cy="34" r="9" fill="#FEE2E2" stroke="#E11D48" strokeWidth="1.5" />
        <path d="M66 30 L74 38 M74 30 L66 38" stroke="#E11D48" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="145" cy="46" r="9" fill="#FEE2E2" stroke="#E11D48" strokeWidth="1.5" />
        <path d="M141 42 L149 50 M149 42 L141 50" stroke="#E11D48" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }

  if (icon === 'simplify') {
    return (
      <svg viewBox="0 0 220 72" className="mx-auto w-48 h-16 block" fill="none" aria-hidden="true">
        <line x1="24" y1="36" x2="196" y2="36" stroke="#0E5A8A" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="48" cy="36" r="7" fill="#FFFFFF" stroke="#0E5A8A" strokeWidth="2" />
        <circle cx="110" cy="36" r="7" fill="#E6F1FA" stroke="#0E5A8A" strokeWidth="2" />
        <circle cx="172" cy="36" r="7" fill="#0B192C" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 220 72" className="mx-auto w-48 h-16 block" fill="none" aria-hidden="true">
      <rect x="20" y="22" width="38" height="28" rx="6" fill="#F0F7FC" stroke="#0E5A8A" strokeWidth="1.5" />
      <rect x="91" y="18" width="38" height="36" rx="7" fill="#0B192C" />
      <rect x="162" y="22" width="38" height="28" rx="6" fill="#0E5A8A" />
      <path d="M58 36 H91 M129 36 H162" stroke="#0284C7" strokeWidth="2.2" />
      <circle cx="110" cy="36" r="6" fill="#38BDF8" />
      <path d="M175 36 L179 40 L187 32" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
