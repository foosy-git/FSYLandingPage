/**
 * Portfolio Catalog & Profile Data
 * --------------------------------
 * To add a new project in the future, append a new object to the `PROJECTS`
 * array below and redeploy.
 *
 * Fields:
 *  - tier: 'flagship' (featured full showcase) | 'experiment' (compact sandbox grid)
 *  - category: 'Biopharma & Industry 4.0' | 'Data & Analytics' | 'Geospatial' | 'Media & Education' | 'Consumer Utility'
 *  - visual: 'batchvision' | 'dataviz' | 'nearby' | 'tellmehow' | 'foodchooser' | 'generic'
 */

export type ProjectTier = 'flagship' | 'experiment';

export type ProjectCategory =
  | 'Biopharma & Industry 4.0'
  | 'Data & Analytics'
  | 'Geospatial'
  | 'Media & Education'
  | 'Consumer Utility';

export type ProjectVisualKey =
  | 'batchvision'
  | 'dataviz'
  | 'nearby'
  | 'tellmehow'
  | 'foodchooser'
  | 'generic';

export interface ProjectItem {
  id: string;
  indexLabel: string;
  title: string;
  subtitle: string;
  summary: string;
  tier: ProjectTier;
  category: ProjectCategory;
  formatLabel: string;
  status: 'Live' | 'Active Channel' | 'Live Prototype';
  liveUrl: string;
  ctaLabel: string;
  accessibleCta: string;
  domainLabel: string;
  highlights: string[];
  tags: string[];
  visual: ProjectVisualKey;
}

export interface ExperienceItem {
  period: string;
  organization: string;
  role: string;
  location: string;
  current?: boolean;
  summary: string;
  highlights: string[];
}

export const PROFILE = {
  name: 'Shi Yun Foo',
  monogram: 'SYF',
  location: 'Singapore',
  roleBadge: 'Life Sciences Digital & AI Consultant',
  headline: 'Digital & AI Value Stream · Bridging Business & Technology · Industry 4.0',
  heroLead:
    'Turning complex systems, public datasets, and everyday curiosity into clear digital products.',
  heroBio:
    'With 12+ years across biopharma manufacturing operations, quality validation (C&Q & CSV), enterprise manufacturing systems, and digital solution delivery, I work by an Eliminate · Simplify · Automate philosophy. Alongside advisory engagements, I build and ship live bioprocess analytics workbenches, data apps, geospatial tools, and educational media to put pragmatic AI and analytics into practice.',
  linkedinUrl: 'https://www.linkedin.com/in/shiyunfoo/',
  youtubeUrl: 'https://www.youtube.com/@TellMeHowLeh',
  email: 'shiyun.fsy@gmail.com',
  organizations: ['NNIT', 'AbbVie', 'GSK Vaccines', 'Sanofi', 'Shire'],
  stats: [
    { value: '12+ Years', label: 'Biopharma & Industry 4.0 Delivery' },
    { value: '3 Pillars', label: 'Eliminate · Simplify · Automate' },
    { value: 'End-to-End', label: 'Strategy, Analytics & AI Execution' },
  ],
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: 'batch-vision',
    indexLabel: '01',
    title: 'Batch Vision',
    subtitle: 'Bioprocess CPV & Golden Batch Analytics Workbench',
    summary:
      'An MSAT and Quality analytics workbench for 100,000 L fed-batch bioprocessing—uniting an interactive P&ID digital twin, ±2σ/±3σ Golden Batch trajectory monitoring, Multivariate SPC (PCA T² & SPE), and FDA Stage 3 CPV / APQR capability reporting across 100 industrial fermentation lots.',
    tier: 'flagship',
    category: 'Biopharma & Industry 4.0',
    formatLabel: 'Web Application',
    status: 'Live',
    liveUrl: 'https://batchvision.cloud.run',
    ctaLabel: 'Launch Live App',
    accessibleCta: 'Launch Batch Vision live web application',
    domainLabel: 'batchvision.cloud.run',
    highlights: [
      'Interactive R-201 bioreactor digital twin with live playback, sensor inspection, and ±3σ excursion replay across 113,935 sensor records',
      '4-component PCA Multivariate SPC (Hotelling’s T² & SPE) with automated root-cause sensor attribution and QA disposition guidance',
      'Stage 3 CPV & APQR capability benchmarking (Cp/Cpk, Ppk, Nelson Run-Rules) comparing Recipe, Operator, and Raman PAT control regimes',
    ],
    tags: ['Bioprocess CPV', 'Digital Twin', 'Multivariate SPC'],
    visual: 'batchvision',
  },
  {
    id: 'sg-dataviz',
    indexLabel: '02',
    title: 'SG DataViz',
    subtitle: 'Interactive Open-Data Intelligence for Singapore',
    summary:
      'Transforms fragmented Singapore public datasets into cohesive, decision-ready interactive dashboards spanning housing, economy, demographics, education, transport, environment, and the Singapore Story.',
    tier: 'flagship',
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
    tier: 'flagship',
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
    tier: 'flagship',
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
  {
    id: 'sg-food-chooser',
    indexLabel: 'E1',
    title: 'Today Jiak Simi???',
    subtitle: 'Instant Singapore Meal-Decision Utility',
    summary:
      'A fast, playful everyday utility built to eliminate lunch and dinner decision fatigue—pairing local Singapore food culture with lightweight algorithmic recommendations.',
    tier: 'experiment',
    category: 'Consumer Utility',
    formatLabel: 'Rapid Prototype',
    status: 'Live Prototype',
    liveUrl: 'https://sgfoodchooser.vercel.app',
    ctaLabel: 'Try Live App',
    accessibleCta: 'Try Today Jiak Simi live web app',
    domainLabel: 'sgfoodchooser.vercel.app',
    highlights: [
      'Zero-friction mobile-first interaction flow',
      'Built to test rapid end-to-end prototyping and user delight',
    ],
    tags: ['Rapid Prototyping', 'Local Culture', 'Consumer UX'],
    visual: 'foodchooser',
  },
];

export const PHILOSOPHY_PILLARS = [
  {
    step: '01',
    title: 'Eliminate',
    description:
      'Remove redundant manual touchpoints, paper-heavy bottlenecks, and low-value reporting before writing a single line of code.',
  },
  {
    step: '02',
    title: 'Simplify',
    description:
      'Redesign workflows and information hierarchy around real end users so complex operations and datasets become effortless to navigate.',
  },
  {
    step: '03',
    title: 'Automate',
    description:
      'Deploy pragmatic integrations, analytics pipelines, and AI-assisted workflows that scale reliably and deliver measurable business value.',
  },
] as const;

export const CAPABILITIES = [
  {
    title: 'Digital & AI Product Management',
    detail:
      'End-to-end strategy, AI-assisted software lifecycle delivery, workflow automation, and cross-functional stakeholder alignment.',
  },
  {
    title: 'Manufacturing Systems (MES, SAP & DCS)',
    detail:
      'Design, deployment, and integration across POMSnet, Siemens Opcenter, Emerson Syncade, SAP (MM/WM/QM/PP), and end-user DCS operations (DeltaV, PCS7).',
  },
  {
    title: 'Data Analytics & KPI Reporting',
    detail:
      'Architecting automated data pipelines, executive dashboards, and digitized KPI reporting across manufacturing and business functions.',
  },
  {
    title: 'Quality Validation, C&Q & CSV',
    detail:
      'QA oversight and review of Commissioning & Qualification (C&Q) documents and protocols (FAT/SAT/IQ/OQ), Computerized Systems Validation (CSV), EBR qualification, and regulatory audit readiness.',
  },
] as const;

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    period: 'Apr 2026 – Present',
    organization: 'Independent Consultant',
    role: 'Life Sciences Digital & AI Consultant',
    location: 'Singapore',
    current: true,
    summary:
      'Partnering with local and global Life Sciences organizations to accelerate digital transformation, modernize manufacturing operations, and scale pragmatic AI and data solutions.',
    highlights: [
      'Digital & AI product strategy, MES/ERP lifecycle advisory, data & KPI reporting pipelines, CSV strategy, and engineering team mentorship',
      'Available for part-time consulting engagements focused on operational streamlining and AI-enabled solutions',
    ],
  },
  {
    period: 'Mar 2023 – Apr 2026',
    organization: 'NNIT',
    role: 'Consulting Manager (Manufacturing Systems & Digital Solutions)',
    location: 'Singapore',
    summary:
      'Led consulting engagements and mentored delivery teams across Manufacturing Systems Management, Digital Solutions Development, and CSV for global biopharma clients.',
    highlights: [
      'AbbVie California (2025–2026): Drove digital transformation across MFG, ENG, QA, QC, BEX, MSAT, and SCM to automate manual processes and KPI reporting',
      'AbbVie Singapore (2023–2026): Led POMSnet MES consulting team and Full EBR (MES–SAP–DeltaV) recipe qualification for Biotech NPI programs',
      'GSK Vaccines Singapore (2024–2026): Directed multi-product, multi-facility Siemens Opcenter MES deployment, MES/SAP/OISPI integration, and CSV delivery',
    ],
  },
  {
    period: 'Aug 2022 – Feb 2023',
    organization: 'Sanofi',
    role: 'Integrated Manufacturing Solutions Coordinator (EVF Singapore)',
    location: 'Singapore',
    summary:
      'Coordinated team resources, schedule, and Siemens Opcenter MES deployment strategy for the Evolutive Vaccine Facility (EVF) Singapore project.',
    highlights: [
      'Collaborated with site and global teams on biotech template recipe harmonization and digital systems integration strategy',
      'Qualified Siemens Opcenter Recipe Designer developing template recipes for biotech manufacturing processes',
    ],
  },
  {
    period: 'Jul 2016 – Aug 2022',
    organization: 'AbbVie',
    role: 'Global MES Consultant (US/EU) · Interim MES Lead · MES Analyst · Quality Validation Engineer',
    location: 'Singapore',
    summary:
      'Six-year progression from Quality Validation (C&Q QA oversight) into site MES leadership and global US/EU POMSnet MES deployment.',
    highlights: [
      'Global MES Consultant & Interim MES Lead (2020–2022): Led 24×7 L1/L2 support across API & Biologics plants, US/EU POMSnet & MES-SAP integration rollout, and built automated monitoring and reporting tools',
      'Quality Validation Engineer (2016–2019): Reviewed C&Q deliverables and protocols for greenfield Biotech and brownfield API plants (clean utilities, process & support equipment), led Validation Review Boards, managed change control/exceptions, and served as validation audit SME',
    ],
  },
  {
    period: 'Jan 2014 – Jul 2016',
    organization: 'Shire',
    role: 'Manufacturing Engineer · Quality Validation Associate',
    location: 'Singapore',
    summary:
      'Foundation spanning Quality Validation protocol review (FAT/SAT/IQ/OQ) and downstream biomanufacturing engineering across MES and DCS operations.',
    highlights: [
      'Manufacturing Engineer (2014–2016): Supported purification C&Q and PPQ runs, served as downstream chromatography, bulk fill & Siemens Opcenter MES SME/trainer, developed/executed MES recipe C&Q protocols interfaced with PCS7 DCS & ERP, and drove EBR exception & CAPA closure',
      'Quality Validation Associate (2014): Reviewed C&Q documents and protocols (FAT/SAT/IQ/OQ) for cGMP compliance, updated validation SOPs, and streamlined validation document workflows',
    ],
  },
];

export const CREDENTIALS = [
  'B.S. Biological Sciences — Nanyang Technological University (NTU)',
  'Generative AI with Large Language Models',
  'Google Business Intelligence Specialization',
  'IBM Data Science Specialization',
  'Data Analyst in SQL Certification',
  'Microsoft Certified: Azure Fundamentals',
] as const;
