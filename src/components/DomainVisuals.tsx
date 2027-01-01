import {
  Activity,
  Award,
  BarChart3,
  Globe,
  Layers,
  MapPin,
  PlayCircle,
} from 'lucide-react';
import type {
  CareerStage,
  PhilosophyIconKey,
  ProjectCategory,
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
  return <BarChart3 className={className} aria-hidden="true" />;
}

/**
 * Contextual Water & Metal Hero visual linking Biopharma Operations,
 * Digital Solutions (MES/EBR), and Data Reporting dashboards with a
 * crisp left-aligned value-stream legend.
 */
export function HeroIsometricVisual() {
  const layers = [
    {
      num: '04',
      title: 'AI, Digital and Data Solutions Development',
      sub: 'Integrated AI solutions and KPI reporting',
      dot: 'bg-water-current',
    },
    {
      num: '03',
      title: 'Manufacturing Systems Deployment and Support',
      sub: 'MES · EBR · SAP · DCS',
      dot: 'bg-water-abyss',
    },
    {
      num: '02',
      title: 'Quality C&Q · CSV',
      sub: 'Validation & Audits',
      dot: 'bg-water-ocean',
    },
    {
      num: '01',
      title: 'Biopharma Floor',
      sub: 'GMP Operations',
      dot: 'bg-metal-silver',
    },
  ];

  return (
    <div className="relative overflow-clip rounded-2xl border border-metal-hairline bg-metal-surface p-2.5 sm:p-3 shadow-metal">
      <div className="relative overflow-clip rounded-xl bg-[#F4F7FB] aspect-[4/3]">
        <img
          src="/images/hero-biopharma-stream.jpg"
          alt="3D isometric illustration connecting a stainless-steel pharmaceutical bioreactor to a cleanroom MES workflow tablet and a frosted-glass KPI data reporting dashboard"
          width={1152}
          height={864}
          fetchPriority="high"
          className="h-full w-full object-cover block"
        />

        {/* Crisp left-aligned value-stream legend in the open left space */}
        <div className="absolute inset-y-0 left-0 flex flex-col justify-between p-3.5 sm:p-5 max-w-[49%]">
          <span className="font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.18em] text-water-ocean">
            Value Stream
          </span>

          <ol className="space-y-2 sm:space-y-2.5 text-left" reversed>
            {layers.map((layer) => (
              <li key={layer.num} className="flex items-start gap-2">
                <span
                  className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${layer.dot}`}
                  aria-hidden="true"
                />
                <div className="text-left">
                  <div className="font-display text-[11px] sm:text-[13px] font-bold leading-snug text-water-abyss">
                    <span className="font-mono text-[10px] sm:text-[11px] text-water-ocean mr-1">
                      {layer.num}
                    </span>
                    {layer.title}
                  </div>
                  <div className="text-[10px] sm:text-[11px] text-metal-steel leading-snug">
                    {layer.sub}
                  </div>
                </div>
              </li>
            ))}
          </ol>

          <span className="font-mono text-[10px] text-metal-steel">
            Regulated GMP · Floor to Insights
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * Representative 3D studio illustration header for each Experience Roadmap stage.
 */
export function StageVisual({ stage }: { stage: CareerStage }) {
  return (
    <div className="relative aspect-[3/2] w-full shrink-0 overflow-clip bg-[#F4F7FB] border-b border-metal-hairline/75">
      <img
        src={stage.imageSrc}
        alt={stage.imageAlt}
        width={960}
        height={640}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover block"
      />
      {stage.current && (
        <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1.5 rounded-full bg-water-abyss/90 backdrop-blur px-2.5 py-0.5 font-mono text-[10px] font-semibold text-sky-200 border border-white/15">
          <span className="h-1.5 w-1.5 rounded-full bg-sky-300" aria-hidden="true" />
          Current
        </span>
      )}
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
