/**
 * Portfolio Catalog & Profile Data
 * --------------------------------
 * To add a new project in the future, append a new object to the `PROJECTS`
 * array below and redeploy.
 *
 * Fields:
 *  - category: 'Biopharma & Industry 4.0' | 'Data & Analytics' | 'Geospatial' | 'Media & Education'
 *  - visual: 'screenshot' | 'tellmehow' | 'generic'
 *  - imageSrc: optional path under /images/... when visual === 'screenshot'
 */

export type ProjectCategory =
  | 'Biopharma & Industry 4.0'
  | 'Data & Analytics'
  | 'Geospatial'
  | 'Media & Education';

export type ProjectVisualKey = 'screenshot' | 'tellmehow' | 'generic';

export type TimelineStageKey =
  | 'operations'
  | 'quality-validation'
  | 'systems'
  | 'industry40';

export type PhilosophyIconKey = 'eliminate' | 'simplify' | 'automate';

export interface ProjectItem {
  id: string;
  indexLabel: string;
  title: string;
  sourceLabel: string;
  summary: string;
  category: ProjectCategory;
  status: 'Live' | 'Active Channel';
  liveUrl: string;
  ctaLabel: string;
  accessibleCta: string;
  domainLabel: string;
  tags: string[];
  visual: ProjectVisualKey;
  imageSrc?: string;
  imageAlt?: string;
}

export interface CareerStage {
  id: string;
  stageNumber: string;
  period: string;
  title: string;
  roleShort: string;
  current?: boolean;
  visualKey: TimelineStageKey;
  imageSrc: string;
  imageAlt: string;
  chips: string[];
  details: string[];
}

export const PROFILE = {
  name: 'Shi Yun Foo',
  monogram: 'SYF',
  location: 'Singapore',
  roleBadge: 'Life Sciences AI, Digital Solutions & Data',
  headline:
    'AI & Digital Solutions · Data Reporting · Bridging Business & Technology',
  heroLead:
    'Bridging biopharma operations, quality validation, and practical AI & Digital solutions.',
  heroBio:
    '12+ years turning complex GMP business processes and C&Q rigor into scalable integrated enterprise AI and Digital solutions.',
  linkedinUrl: 'https://www.linkedin.com/in/shiyunfoo/',
  youtubeUrl: 'https://www.youtube.com/@TellMeHowLeh',
  stats: [
    { value: '12+ Yrs', label: 'Regulated GMP' },
    { value: 'SG · US · EU', label: 'Global Programs' },
    { value: '4 Layers', label: 'Floor to Insights' },
  ],
} as const;

/**
 * Chronological left-to-right career progression (01 → 04).
 */
export const EXPERIENCE_TIMELINE: CareerStage[] = [
  {
    id: 'stage-01',
    stageNumber: '01',
    period: '2014 – 2016',
    title: 'Operations & C&Q Foundation',
    roleShort: 'Mfg Engineer · Quality Validation',
    visualKey: 'operations',
    imageSrc: '/images/stage-ops-iso.jpg',
    imageAlt:
      '3D isometric stainless steel pharmaceutical bioreactor representing GMP operations and C&Q foundation',
    chips: ['FAT/SAT/IQ/OQ', 'PPQ', 'CAPA'],
    details: [
      'Reviewed C&Q documents and protocols (FAT/SAT/IQ/OQ) for cGMP compliance, updated validation SOPs, and streamlined validation documentation workflows.',
      'Supported purification C&Q & PPQ runs, served as downstream chromatography, bulk fill & Siemens Opcenter MES SME/trainer, operated PCS7 DCS, executed MES recipe C&Q protocols, and drove EBR/CAPA closure.',
    ],
  },
  {
    id: 'stage-02',
    stageNumber: '02',
    period: '2016 – 2019',
    title: 'Quality Validation (C&Q)',
    roleShort: 'Quality Validation Engineer',
    visualKey: 'quality-validation',
    imageSrc: '/images/stage-validation-iso.jpg',
    imageAlt:
      '3D isometric brushed stainless-steel C&Q qualification protocol clipboard with verified checkmarks, calibrated pressure gauge, and QA approval badge',
    chips: ['C&Q Review', 'VRB Lead', 'Audit SME'],
    details: [
      'Provided QA oversight and reviewed Commissioning & Qualification (C&Q) protocols and deliverables across greenfield Biotech & brownfield API utilities and equipment.',
      'Led site Validation Review Boards, managed change control & exception reporting, and served as validation SME across internal and external regulatory audits.',
    ],
  },
  {
    id: 'stage-03',
    stageNumber: '03',
    period: '2019 – 2023',
    title: 'Manufacturing Systems Deployment and Support',
    roleShort: 'Global MES Consultant · Interim Lead',
    visualKey: 'systems',
    imageSrc: '/images/stage-mes-iso.jpg',
    imageAlt:
      '3D isometric cleanroom MES touchscreen showing electronic batch workflow connected to enterprise SAP and DCS modules',
    chips: ['POMSnet', 'Opcenter', 'SAP–DCS'],
    details: [
      'Oversaw 24×7 L1/L2 manufacturing IT support across API & Biologics plants plus US/EU POMSnet rollout and SAP (MM/WM/QM/PP) cut-over readiness.',
      'Qualified Siemens Opcenter Recipe Designer for biotech template harmonization and built automated monitoring & verification tools.',
    ],
  },
  {
    id: 'stage-04',
    stageNumber: '04',
    period: '2023 – Present',
    title: 'AI, Digital and Data Solutions Development',
    roleShort: 'Independent · Consulting Manager',
    current: true,
    visualKey: 'industry40',
    imageSrc: '/images/stage-digital-reporting.jpg',
    imageAlt:
      '3D isometric executive analytics monitor and tablet displaying KPI data reporting charts and practical digital workflow dashboards',
    chips: ['AI & Digital', 'Data Reporting', 'CSV'],
    details: [
      'Delivered practical AI and Digital solutions alongside automated KPI data reporting across MFG, ENG, QA, QC, BEX, MSAT, and SCM.',
      'Led multi-product POMSnet & Siemens Opcenter deployments, Full EBR (MES–SAP–DeltaV / OISPI) qualification, CSV strategy, and team mentorship.',
    ],
  },
];

export const PHILOSOPHY_PILLARS = [
  {
    step: '01',
    title: 'Eliminate',
    icon: 'eliminate' as PhilosophyIconKey,
    caption: 'Strip redundant manual steps before adding software.',
  },
  {
    step: '02',
    title: 'Simplify',
    icon: 'simplify' as PhilosophyIconKey,
    caption: 'Design clear, intuitive flows around real end users.',
  },
  {
    step: '03',
    title: 'Automate',
    icon: 'automate' as PhilosophyIconKey,
    caption:
      'Scale with practical AI and Digital solutions alongside automated data reporting.',
  },
] as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: 'batch-vision',
    indexLabel: '01',
    title: 'Batch Vision',
    sourceLabel: 'Open-Source IndPenSim V3.1',
    summary:
      'Bioprocess digital twin, ±2σ/±3σ Golden Batch replay, PCA Multivariate SPC, and Stage 3 CPV built on open-source industrial fermentation data.',
    category: 'Biopharma & Industry 4.0',
    status: 'Live',
    liveUrl: 'https://batchvision.cloud.run',
    ctaLabel: 'Launch',
    accessibleCta: 'Launch Batch Vision live web application',
    domainLabel: 'batchvision.cloud.run',
    tags: ['Open-Source Data', '100,000 L Digital Twin', 'PCA T² & SPE'],
    visual: 'screenshot',
    imageSrc: '/images/preview-batchvision.jpg',
    imageAlt:
      'Live screenshot of Batch Vision Process Digital Twin displaying the 100,000 L R-201 bioreactor P&ID schematic and sensor trajectory telemetry',
  },
  {
    id: 'sg-dataviz',
    indexLabel: '02',
    title: 'SG DataViz',
    sourceLabel: 'data.gov.sg',
    summary:
      'Interactive open-data intelligence portal visualizing multi-decade trends across Singapore housing, economy, transport, education, and demographics.',
    category: 'Data & Analytics',
    status: 'Live',
    liveUrl: 'https://sgdataviz.cloud.run',
    ctaLabel: 'Launch',
    accessibleCta: 'Launch SG DataViz live web application',
    domainLabel: 'sgdataviz.cloud.run',
    tags: ['7 National Themes', 'HDB & COE', 'Open Data'],
    visual: 'screenshot',
    imageSrc: '/images/preview-sgdataviz.jpg',
    imageAlt:
      'Live screenshot of SG DataViz open-data portal highlighting The Singapore Story and live national economic and demographic indicators',
  },
  {
    id: 'sg-nearby',
    indexLabel: '03',
    title: 'SG Nearby',
    sourceLabel: 'Singapore Maps',
    summary:
      'Interactive walkability and neighborhood explorer mapping 5–15 min pedestrian radii, MRT/hawkers, and 1km/2km MOE Primary School priority rings.',
    category: 'Geospatial',
    status: 'Live',
    liveUrl: 'https://sgnearby.cloud.run',
    ctaLabel: 'Launch',
    accessibleCta: 'Launch SG Nearby live web application',
    domainLabel: 'sgnearby.cloud.run',
    tags: ['1km / 2km Schools', 'Walkability Score', 'Geospatial UX'],
    visual: 'screenshot',
    imageSrc: '/images/preview-sgnearby.jpg',
    imageAlt:
      'Live screenshot of SG Nearby interactive Singapore map with 1km and 2km primary school rings, MRT markers, and 91/100 walkability panel',
  },
  {
    id: 'tell-me-how',
    indexLabel: '04',
    title: 'Tell Me How',
    sourceLabel: 'YouTube Channel',
    summary:
      'Short-form science and curiosity channel distilling everyday phenomena into 30-second visual stories powered by automated content workflows.',
    category: 'Media & Education',
    status: 'Active Channel',
    liveUrl: 'https://www.youtube.com/@TellMeHowLeh',
    ctaLabel: 'Watch',
    accessibleCta: 'Watch Tell Me How on YouTube',
    domainLabel: 'youtube.com/@TellMeHowLeh',
    tags: ['155+ Shorts', '11K+ Views', 'Automated Workflows'],
    visual: 'tellmehow',
  },
];
