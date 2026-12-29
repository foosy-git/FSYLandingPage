/**
 * Portfolio Catalog & Profile Data
 * --------------------------------
 * To add a new project in the future, append a new object to the `PROJECTS`
 * array below and redeploy.
 *
 * Fields:
 *  - category: 'Biopharma & Industry 4.0' | 'Data & Analytics' | 'Geospatial' | 'Media & Education'
 *  - visual: 'batchvision' | 'dataviz' | 'nearby' | 'tellmehow' | 'generic'
 */

export type ProjectCategory =
  | 'Biopharma & Industry 4.0'
  | 'Data & Analytics'
  | 'Geospatial'
  | 'Media & Education';

export type ProjectVisualKey =
  | 'batchvision'
  | 'dataviz'
  | 'nearby'
  | 'tellmehow'
  | 'generic';

export type TimelineIconKey =
  | 'industry40'
  | 'systems'
  | 'quality-validation'
  | 'operations';

export type PhilosophyIconKey = 'eliminate' | 'simplify' | 'automate';

export interface ProjectItem {
  id: string;
  indexLabel: string;
  title: string;
  subtitle: string;
  summary: string;
  category: ProjectCategory;
  formatLabel: string;
  status: 'Live' | 'Active Channel';
  liveUrl: string;
  ctaLabel: string;
  accessibleCta: string;
  domainLabel: string;
  highlights: string[];
  tags: string[];
  visual: ProjectVisualKey;
}

export interface CareerStage {
  stageNumber: string;
  period: string;
  area: string;
  title: string;
  roleSummary: string;
  current?: boolean;
  icon: TimelineIconKey;
  keyFocus: string[];
  pillars: string[];
}

export const PROFILE = {
  name: 'Shi Yun Foo',
  monogram: 'SYF',
  location: 'Singapore',
  roleBadge: 'Life Sciences Digital & AI Consultant',
  headline: 'Digital & AI Value Stream · Bridging Business & Technology · Industry 4.0',
  heroLead:
    'Bridging biopharma operations, quality validation, digital systems, and pragmatic AI.',
  heroBio:
    '12+ years across regulated pharmaceutical and biotech manufacturing—applying an Eliminate · Simplify · Automate philosophy to turn complex workflows, validation rigor, and enterprise data into scalable, user-ready solutions.',
  linkedinUrl: 'https://www.linkedin.com/in/shiyunfoo/',
  youtubeUrl: 'https://www.youtube.com/@TellMeHowLeh',
  stats: [
    { value: '12+ Years', label: 'Regulated Biopharma & Industry 4.0' },
    { value: 'SG · US · EU', label: 'Multi-Site Global Delivery' },
    { value: 'End-to-End', label: 'Floor, Validation & Digital AI' },
  ],
} as const;

export const EXPERIENCE_TIMELINE: CareerStage[] = [
  {
    stageNumber: '04',
    period: '2023 – Present',
    area: 'Digital, AI & Advisory',
    title: 'Digital & AI Value Stream Consulting',
    roleSummary:
      'Independent Consultant · Consulting Manager (Manufacturing Systems & Digital Solutions)',
    current: true,
    icon: 'industry40',
    keyFocus: [
      'Drove cross-functional digitization and automated KPI reporting across MFG, ENG, QA, QC, BEX, MSAT, and SCM',
      'Led multi-product, multi-facility MES deployments (POMSnet, Siemens Opcenter), Full EBR (MES–SAP–DeltaV / OISPI) qualification, CSV strategy, and team mentorship',
    ],
    pillars: ['Digital & AI Strategy', 'KPI Automation', 'MES & CSV Advisory'],
  },
  {
    stageNumber: '03',
    period: '2019 – 2023',
    area: 'Enterprise Digital Systems',
    title: 'Global & Site MES Architecture & Integration',
    roleSummary:
      'Integrated Manufacturing Solutions Coordinator · Global MES Consultant (US/EU) · Interim MES Lead',
    icon: 'systems',
    keyFocus: [
      'Oversaw 24×7 L1/L2 manufacturing IT support across API & Biologics plants plus US/EU POMSnet rollout and SAP (MM/WM/QM/PP) integration cut-over readiness',
      'Qualified Siemens Opcenter Recipe Designer for biotech template harmonization and built automated system monitoring, verification, and reporting tools',
    ],
    pillars: ['POMSnet & Opcenter', 'MES–SAP–DeltaV', 'Global Rollouts'],
  },
  {
    stageNumber: '02',
    period: '2016 – 2019',
    area: 'Quality Validation (C&Q)',
    title: 'Quality Validation & C&Q Protocol Oversight',
    roleSummary: 'Quality Validation Engineer — Greenfield Biotech & Brownfield API Plants',
    icon: 'quality-validation',
    keyFocus: [
      'Provided QA oversight and reviewed Commissioning & Qualification (C&Q) deliverables and protocols for clean utilities, process equipment, and support equipment',
      'Led site Validation Review Board meetings, managed change control & exception reporting, and served as validation SME across internal and external regulatory audits',
    ],
    pillars: ['C&Q Protocol Review', 'Validation Review Board', 'Audit SME'],
  },
  {
    stageNumber: '01',
    period: '2014 – 2016',
    area: 'Operations & C&Q Foundation',
    title: 'Biopharma Manufacturing & C&Q Execution',
    roleSummary: 'Manufacturing Engineer · Quality Validation Associate',
    icon: 'operations',
    keyFocus: [
      'Reviewed C&Q documents and protocols (FAT/SAT/IQ/OQ) for cGMP compliance, updated validation SOPs, and streamlined validation documentation workflows',
      'Supported purification C&Q & PPQ runs, served as downstream chromatography, bulk fill & Siemens Opcenter MES SME/trainer, operated PCS7 DCS, executed MES recipe C&Q protocols, and drove EBR/CAPA closure',
    ],
    pillars: ['FAT/SAT/IQ/OQ', 'Downstream Operations', 'PPQ & CAPA'],
  },
];

export const PHILOSOPHY_PILLARS = [
  {
    step: '01',
    title: 'Eliminate',
    icon: 'eliminate' as PhilosophyIconKey,
    description:
      'Remove redundant manual touchpoints, paper-heavy bottlenecks, and low-value reporting before introducing new software.',
  },
  {
    step: '02',
    title: 'Simplify',
    icon: 'simplify' as PhilosophyIconKey,
    description:
      'Redesign cross-functional workflows and information hierarchy around real operators and stakeholders so complex systems feel intuitive.',
  },
  {
    step: '03',
    title: 'Automate',
    icon: 'automate' as PhilosophyIconKey,
    description:
      'Deploy pragmatic integrations, validated data pipelines, and AI-assisted workflows that scale reliably and deliver measurable business value.',
  },
] as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: 'batch-vision',
    indexLabel: '01',
    title: 'Batch Vision',
    subtitle: 'Bioprocess CPV & Golden Batch Analytics Workbench',
    summary:
      'An independent MSAT and Quality analytics workbench built exclusively on the open-source IndPenSim V3.1 industrial fermentation dataset (no proprietary or client data)—uniting an interactive 100,000 L P&ID digital twin, ±2σ/±3σ Golden Batch monitoring, Multivariate SPC (PCA T² & SPE), and FDA Stage 3 CPV / APQR reporting.',
    category: 'Biopharma & Industry 4.0',
    formatLabel: 'Web Application',
    status: 'Live',
    liveUrl: 'https://batchvision.cloud.run',
    ctaLabel: 'Launch Live App',
    accessibleCta: 'Launch Batch Vision live web application',
    domainLabel: 'batchvision.cloud.run',
    highlights: [
      'Built 100% on publicly published open-source benchmark data (IndPenSim V3.1 · 100 lots, 113,935 sensor records)',
      'Interactive R-201 bioreactor digital twin with live playback, sensor inspection, and ±3σ excursion replay',
      '4-component PCA Multivariate SPC (Hotelling’s T² & SPE) and Stage 3 CPV / APQR capability benchmarking (Cp/Cpk, Ppk, Nelson Run-Rules)',
    ],
    tags: ['Open-Source Data', 'Digital Twin', 'Bioprocess CPV', 'Multivariate SPC'],
    visual: 'batchvision',
  },
  {
    id: 'sg-dataviz',
    indexLabel: '02',
    title: 'SG DataViz',
    subtitle: 'Interactive Open-Data Intelligence for Singapore',
    summary:
      'Transforms fragmented Singapore public datasets into cohesive, decision-ready interactive dashboards spanning housing, economy, demographics, education, transport, environment, and the Singapore Story.',
    category: 'Data & Analytics',
    formatLabel: 'Web Application',
    status: 'Live',
    liveUrl: 'https://sgdataviz.cloud.run',
    ctaLabel: 'Launch Live App',
    accessibleCta: 'Launch SG DataViz live web application',
    domainLabel: 'sgdataviz.cloud.run',
    highlights: [
      'Multi-decade trend exploration across 7 national themes including HDB resale & COE dynamics',
      'Editorial chart hierarchy engineered for immediate executive clarity without spreadsheet friction',
      'Aligned with official public releases published on data.gov.sg',
    ],
    tags: ['Open Data', 'Executive Dashboards', 'Data Storytelling'],
    visual: 'dataviz',
  },
  {
    id: 'sg-nearby',
    indexLabel: '03',
    title: 'SG Nearby',
    subtitle: 'Singapore Neighborhood Walkability & Amenity Explorer',
    summary:
      'Helps homebuyers, renters, and residents evaluate any Singapore postal code or custom dropped map pin—instantly mapping walking radii, transit access, daily amenities, and MOE primary school priority zones.',
    category: 'Geospatial',
    formatLabel: 'Web Application',
    status: 'Live',
    liveUrl: 'https://sgnearby.cloud.run',
    ctaLabel: 'Launch Live App',
    accessibleCta: 'Launch SG Nearby live web application',
    domainLabel: 'sgnearby.cloud.run',
    highlights: [
      '5, 10, and 15-minute pedestrian radius toggles with interactive click-anywhere reverse geocoding',
      'Dedicated 1km & 2km MOE Primary School priority rings built for Phase 2C home evaluation',
      'Algorithmic Walkability & Convenience Score (0–100) across MRT/LRT, hawkers, parks & healthcare',
    ],
    tags: ['Geospatial Product', 'Urban Analytics', 'Decision Support'],
    visual: 'nearby',
  },
  {
    id: 'tell-me-how',
    indexLabel: '04',
    title: 'Tell Me How',
    subtitle: 'Daily 30-Second Everyday Science & Curiosity Explainers',
    summary:
      'A short-form educational YouTube channel distilling counterintuitive physics, biology, and everyday phenomena into punchy 30-second visual stories—combining structured clarity with repeatable AI-assisted media workflows.',
    category: 'Media & Education',
    formatLabel: 'YouTube Channel',
    status: 'Active Channel',
    liveUrl: 'https://www.youtube.com/@TellMeHowLeh',
    ctaLabel: 'Watch Channel',
    accessibleCta: 'Watch Tell Me How on YouTube',
    domainLabel: 'youtube.com/@TellMeHowLeh',
    highlights: [
      '155+ published explainer Shorts with 11,000+ views since launch',
      'Designed to make complex mechanisms immediately intuitive in under 30 seconds',
      'Built on disciplined, automated storytelling and publishing workflows',
    ],
    tags: ['Science Communication', 'Short-Form Media', 'Content Automation'],
    visual: 'tellmehow',
  },
];
