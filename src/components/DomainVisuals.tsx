import {
  Activity,
  Award,
  BarChart3,
  CheckCircle2,
  ClipboardCheck,
  Cpu,
  Factory,
  FileCheck2,
  Layers,
  MapPin,
  Network,
  PlayCircle,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Workflow,
  Scissors,
} from 'lucide-react';
import type {
  CapabilityIconKey,
  PhilosophyIconKey,
  ProjectCategory,
  TimelineIconKey,
} from '../data/projects';

export function DomainIcon({
  icon,
  className = 'h-5 w-5',
}: {
  icon: CapabilityIconKey | TimelineIconKey;
  className?: string;
}) {
  switch (icon) {
    case 'operations':
      return <Factory className={className} aria-hidden="true" />;
    case 'quality-validation':
      return <ClipboardCheck className={className} aria-hidden="true" />;
    case 'csv':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'systems':
      return <Network className={className} aria-hidden="true" />;
    case 'industry40':
      return <Cpu className={className} aria-hidden="true" />;
    case 'file-check':
      return <FileCheck2 className={className} aria-hidden="true" />;
    default:
      return <Layers className={className} aria-hidden="true" />;
  }
}

export function PhilosophyIcon({
  icon,
  className = 'h-5 w-5',
}: {
  icon: PhilosophyIconKey;
  className?: string;
}) {
  switch (icon) {
    case 'eliminate':
      return <Scissors className={className} aria-hidden="true" />;
    case 'simplify':
      return <SlidersHorizontal className={className} aria-hidden="true" />;
    case 'automate':
      return <Workflow className={className} aria-hidden="true" />;
  }
}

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
  if (index === 1) return <ShieldCheck className={className} aria-hidden="true" />;
  return <Sparkles className={className} aria-hidden="true" />;
}

/**
 * Architectural diagram illustrating how GMP Manufacturing Operations,
 * Quality Validation (C&Q), and CSV form the regulated foundation powering
 * Enterprise Digital Systems and Industry 4.0 / Pragmatic AI value streams.
 */
export function CrossFunctionalDiagram() {
  return (
    <div
      className="rounded-2xl border border-metal-hairline bg-metal-canvas p-5 sm:p-6 shadow-metal"
      aria-label="Cross-functional architecture connecting Operations, Quality Validation, and CSV to Digital Systems and Industry 4.0"
    >
      <div className="flex items-center justify-between gap-2 border-b border-metal-hairline pb-3">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-water-ocean">
          Cross-Functional Value Stream
        </span>
        <span className="rounded-full bg-water-foam px-2.5 py-0.5 font-mono text-[10px] font-semibold text-water-ocean border border-water-ocean/20">
          Regulated GMP
        </span>
      </div>

      {/* Top Tier: Industry 4.0 & Pragmatic AI */}
      <div className="mt-4 rounded-xl bg-gradient-to-r from-water-abyss via-water-deep to-[#0E3A5C] p-4 text-white border border-metal-silver/20">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-sky-300">
            <Cpu className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <div className="font-display text-sm font-bold tracking-tight">
              Industry 4.0, Data Analytics &amp; Pragmatic AI
            </div>
            <div className="text-[11px] text-slate-300">
              Automated KPI Reporting · AI Workflows · Digital Product Delivery
            </div>
          </div>
        </div>
      </div>

      {/* Connector arrows */}
      <div className="flex justify-center py-2" aria-hidden="true">
        <svg viewBox="0 0 240 22" className="w-48 h-5" fill="none">
          <path d="M120 20V4M120 4L115 9M120 4L125 9" stroke="#0E5A8A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M40 20V12H200V20" stroke="#94A3B8" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      {/* Middle Tier: Enterprise Digital Systems */}
      <div className="rounded-xl border border-water-ocean/25 bg-water-foam/75 p-3.5">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-water-ocean border border-water-ocean/20">
            <Network className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <div className="font-display text-xs font-bold uppercase tracking-wider text-water-abyss">
              Enterprise Digital Systems &amp; Integration
            </div>
            <div className="mt-0.5 text-[11px] text-metal-steel">
              MES (POMSnet · Opcenter · Syncade) · SAP (MM/WM/QM/PP) · DCS (DeltaV · PCS7)
            </div>
          </div>
        </div>
      </div>

      {/* Connector arrows */}
      <div className="flex justify-center py-2" aria-hidden="true">
        <svg viewBox="0 0 240 22" className="w-48 h-5" fill="none">
          <path d="M120 20V4M40 20V10H200V20" stroke="#94A3B8" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="40" cy="19" r="2.2" fill="#0E5A8A" />
          <circle cx="120" cy="19" r="2.2" fill="#0E5A8A" />
          <circle cx="200" cy="19" r="2.2" fill="#0E5A8A" />
        </svg>
      </div>

      {/* Foundation Tier: 3 Regulated GMP Pillars */}
      <div className="grid grid-cols-3 gap-2">
        <div className="rounded-lg border border-metal-hairline bg-white p-2.5 text-center">
          <Factory className="mx-auto h-4 w-4 text-water-ocean" aria-hidden="true" />
          <div className="mt-1.5 font-display text-[11px] font-bold text-water-abyss">
            Operations
          </div>
          <div className="mt-0.5 text-[10px] leading-tight text-metal-steel">
            Biotech &amp; API Floor
          </div>
        </div>
        <div className="rounded-lg border border-metal-hairline bg-white p-2.5 text-center">
          <ClipboardCheck className="mx-auto h-4 w-4 text-water-ocean" aria-hidden="true" />
          <div className="mt-1.5 font-display text-[11px] font-bold text-water-abyss">
            Quality C&amp;Q
          </div>
          <div className="mt-0.5 text-[10px] leading-tight text-metal-steel">
            FAT/SAT/IQ/OQ Review
          </div>
        </div>
        <div className="rounded-lg border border-metal-hairline bg-white p-2.5 text-center">
          <CheckCircle2 className="mx-auto h-4 w-4 text-water-ocean" aria-hidden="true" />
          <div className="mt-1.5 font-display text-[11px] font-bold text-water-abyss">
            CSV &amp; EBR
          </div>
          <div className="mt-0.5 text-[10px] leading-tight text-metal-steel">
            Audit Readiness
          </div>
        </div>
      </div>
    </div>
  );
}
