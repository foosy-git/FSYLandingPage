import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Compass,
  Linkedin,
  MapPin,
  Play,
} from 'lucide-react';
import {
  CAPABILITIES,
  CROSS_FUNCTIONAL_PILLARS,
  EXPERIENCE_TIMELINE,
  PHILOSOPHY_PILLARS,
  PROFILE,
  PROJECTS,
  type ProjectCategory,
} from './data/projects';
import { ProjectVisual } from './components/ProjectVisual';
import {
  CategoryIcon,
  CrossFunctionalDiagram,
  DomainIcon,
  PhilosophyIcon,
  StatIcon,
} from './components/DomainVisuals';

type FilterValue = 'All' | ProjectCategory;

export function App() {
  const filterCategories = useMemo<FilterValue[]>(() => {
    const unique = Array.from(new Set(PROJECTS.map((p) => p.category)));
    return ['All', ...unique];
  }, []);

  const [activeFilter, setActiveFilter] = useState<FilterValue>('All');

  const visibleProjects = useMemo(
    () =>
      activeFilter === 'All'
        ? PROJECTS
        : PROJECTS.filter((p) => p.category === activeFilter),
    [activeFilter],
  );

  return (
    <div className="min-h-dvh flex flex-col bg-metal-canvas text-water-abyss">
      <a href="#main-content" className="skip-link visually-hidden">
        Skip to main content
      </a>

      {/* Sticky Platinum & Abyssal Header */}
      <header className="sticky top-0 z-40 border-b border-metal-hairline/90 bg-metal-surface/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a
            href="#top"
            className="inline-flex items-center gap-3 text-water-abyss no-underline group min-h-[44px]"
          >
            <span
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-water-abyss text-metal-canvas font-display text-xs font-bold tracking-wider border border-metal-silver/35 shadow-sm transition-colors group-hover:bg-water-deep"
              aria-hidden="true"
            >
              {PROFILE.monogram}
            </span>
            <span className="font-display text-base font-bold tracking-tight text-water-abyss">
              {PROFILE.name}
            </span>
          </a>

          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-7 text-sm font-medium text-metal-steel">
              <li>
                <a
                  href="#timeline"
                  className="py-2 transition-colors hover:text-water-abyss"
                >
                  Experience
                </a>
              </li>
              <li>
                <a
                  href="#approach"
                  className="py-2 transition-colors hover:text-water-abyss"
                >
                  Approach
                </a>
              </li>
              <li>
                <a
                  href="#capabilities"
                  className="py-2 transition-colors hover:text-water-abyss"
                >
                  Capabilities
                </a>
              </li>
              <li>
                <a
                  href="#projects"
                  className="py-2 transition-colors hover:text-water-abyss"
                >
                  Projects
                </a>
              </li>
            </ul>
          </nav>

          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-water-abyss px-4 py-2.5 text-xs sm:text-sm font-semibold text-metal-canvas transition-colors hover:bg-water-ocean min-h-[44px]"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
            <span>LinkedIn</span>
            <ArrowUpRight className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
          </a>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Hero Section */}
        <section className="relative border-b border-metal-hairline water-metal-hero">
          <div className="mx-auto max-w-6xl px-5 pt-14 pb-14 sm:px-8 sm:pt-20 sm:pb-18 lg:pt-24 lg:pb-20">
            <div className="max-w-4xl">
              <div className="animate-editorial-in inline-flex flex-wrap items-center gap-2.5 rounded-full border border-metal-hairline bg-metal-surface/95 px-3.5 py-1.5 text-xs font-medium text-metal-steel shadow-sm">
                <span className="inline-flex items-center gap-1.5 text-water-abyss font-semibold">
                  <MapPin className="h-3.5 w-3.5 text-water-ocean" aria-hidden="true" />
                  {PROFILE.location}
                </span>
                <span className="text-metal-silver" aria-hidden="true">
                  ·
                </span>
                <span>{PROFILE.roleBadge}</span>
              </div>

              <h1
                id="main-content"
                tabIndex={-1}
                className="animate-editorial-delay-1 mt-6 font-display text-4xl font-extrabold tracking-[-0.03em] text-water-abyss sm:text-5xl lg:text-[3.45rem] lg:leading-[1.09] text-balance"
              >
                {PROFILE.heroLead}
              </h1>

              <p className="animate-editorial-delay-2 mt-6 max-w-3xl text-base leading-relaxed text-metal-steel sm:text-lg sm:leading-relaxed">
                {PROFILE.heroBio}
              </p>

              <div className="animate-editorial-delay-2 mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-water-abyss px-6 py-3 text-sm font-semibold text-metal-canvas shadow-metal transition-colors hover:bg-water-ocean min-h-[44px]"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  <span>Connect on LinkedIn</span>
                  <ArrowUpRight className="h-4 w-4 opacity-80" aria-hidden="true" />
                </a>

                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-full border border-metal-hairline bg-metal-surface px-5 py-3 text-sm font-semibold text-water-abyss transition-colors hover:border-water-ocean/45 hover:bg-water-foam min-h-[44px]"
                >
                  <Compass className="h-4 w-4 text-water-ocean" aria-hidden="true" />
                  <span>Explore Personal Projects</span>
                </a>
              </div>
            </div>

            {/* 5-Pillar Cross-Functional Regulated GMP Visual Strip */}
            <div className="mt-12 border-t border-metal-hairline pt-8">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-water-ocean">
                Cross-Functional Regulated GMP Scope
              </p>
              <ul
                className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5"
                role="list"
              >
                {CROSS_FUNCTIONAL_PILLARS.map((pillar) => (
                  <li
                    key={pillar.label}
                    className="flex items-center gap-3 rounded-xl border border-metal-hairline bg-metal-surface/95 px-3.5 py-3 shadow-sm"
                  >
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-water-foam text-water-ocean border border-water-ocean/15">
                      <DomainIcon icon={pillar.icon} className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="font-display text-sm font-bold leading-tight text-water-abyss">
                        {pillar.label}
                      </div>
                      <div className="mt-0.5 text-[11px] text-metal-steel truncate">
                        {pillar.sublabel}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Executive Credibility Strip with Icons */}
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {PROFILE.stats.map((stat, idx) => (
                <div
                  key={stat.label}
                  className="flex items-start gap-3.5 rounded-xl border border-metal-hairline/80 bg-metal-surface/70 px-4 py-3.5"
                >
                  <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-water-abyss text-sky-300">
                    <StatIcon index={idx} className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="font-display text-lg font-bold tracking-tight text-water-abyss sm:text-xl">
                      {stat.value}
                    </div>
                    <div className="mt-0.5 text-xs sm:text-sm text-metal-steel">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Visual Experience Timeline (Grouped by Key Area) */}
        <section id="timeline" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-water-ocean">
                Career Arc · 2014 – Present
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-water-abyss sm:text-4xl">
                Visual Experience Timeline
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-metal-steel sm:text-base">
                A 12-year cross-functional progression grouped by key area—from hands-on C&amp;Q
                protocol review and biopharma floor operations to global MES architecture and
                Digital &amp; AI consulting leadership.
              </p>
            </div>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-water-ocean underline decoration-water-ocean/35 underline-offset-4 transition-colors hover:text-water-abyss hover:decoration-water-abyss min-h-[40px] shrink-0"
            >
              <span>Full role history on LinkedIn</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          {/* Desktop 4-Step Visual Progression Bar */}
          <div
            className="mt-10 hidden lg:grid lg:grid-cols-4 gap-4 relative"
            aria-hidden="true"
          >
            <div className="absolute left-12 right-12 top-5 h-[2px] bg-gradient-to-r from-water-current via-water-ocean to-metal-hairline" />
            {EXPERIENCE_TIMELINE.map((stage) => (
              <div
                key={`step-${stage.stageNumber}`}
                className="relative flex flex-col items-start rounded-xl border border-metal-hairline bg-metal-surface p-3.5 shadow-sm"
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className={`inline-flex h-8 w-8 items-center justify-center rounded-lg ${
                      stage.current
                        ? 'bg-water-abyss text-sky-300'
                        : 'bg-water-foam text-water-ocean border border-water-ocean/15'
                    }`}
                  >
                    <DomainIcon icon={stage.icon} className="h-4 w-4" />
                  </span>
                  <span className="font-mono text-[11px] font-semibold text-water-ocean">
                    {stage.stageNumber} · {stage.period}
                  </span>
                </div>
                <div className="mt-2 font-display text-xs font-bold text-water-abyss">
                  {stage.area}
                </div>
              </div>
            ))}
          </div>

          {/* Vertical Visual Milestone Rail */}
          <ol className="relative mt-10 space-y-6 border-l-2 border-metal-hairline pl-7 sm:pl-9">
            {EXPERIENCE_TIMELINE.map((stage) => (
              <li key={stage.stageNumber} className="relative">
                <span
                  aria-hidden="true"
                  className={`absolute -left-[41px] sm:-left-[49px] top-5 inline-flex h-8 w-8 items-center justify-center rounded-full ring-4 ring-metal-canvas ${
                    stage.current
                      ? 'bg-water-abyss text-sky-300 shadow-[0_0_0_3px_rgba(2,132,199,0.2)]'
                      : 'bg-metal-surface text-water-ocean border border-water-ocean/35'
                  }`}
                >
                  <DomainIcon icon={stage.icon} className="h-4 w-4" />
                </span>

                <article className="card-lift rounded-2xl border border-metal-hairline bg-metal-surface p-5 sm:p-6 shadow-metal hover:border-water-ocean/35 hover:shadow-metal-hover">
                  <div className="flex flex-wrap items-center justify-between gap-2.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-metal-silver">
                        Stage {stage.stageNumber}
                      </span>
                      <span className="rounded-full bg-metal-mist px-2.5 py-0.5 text-xs font-semibold text-water-abyss border border-metal-hairline">
                        {stage.area}
                      </span>
                      {stage.current && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-water-foam px-2.5 py-0.5 text-[11px] font-semibold text-water-ocean border border-water-ocean/20">
                          <span
                            className="h-1.5 w-1.5 rounded-full bg-water-current"
                            aria-hidden="true"
                          />
                          Current
                        </span>
                      )}
                    </div>
                    <span className="font-mono text-xs font-semibold text-water-ocean">
                      {stage.period}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-water-abyss sm:text-2xl">
                    {stage.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-water-ocean sm:text-sm">
                    {stage.roleSummary}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-metal-steel">
                    {stage.summary}
                  </p>

                  <ul
                    className="mt-4 space-y-2 border-t border-metal-hairline/80 pt-4"
                    role="list"
                  >
                    {stage.keyFocus.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm text-water-abyss/85"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-water-ocean"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <ul className="balanced-pills mt-4 gap-2" role="list">
                    {stage.pillars.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-md bg-metal-canvas px-2.5 py-1 font-mono text-[11px] font-medium text-metal-steel border border-metal-hairline"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </article>
              </li>
            ))}
          </ol>
        </section>

        {/* Operating Philosophy: Eliminate · Simplify · Automate */}
        <section
          id="approach"
          className="border-y border-metal-hairline bg-metal-mist/60 py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-water-ocean">
                Operating Philosophy
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-water-abyss sm:text-4xl">
                Eliminate · Simplify · Automate
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-metal-steel sm:text-base">
                The same disciplined framework that guides enterprise digital transformation in
                regulated GMP environments shapes the personal projects showcased below.
              </p>
            </div>

            <ol className="mt-10 grid gap-6 md:grid-cols-3">
              {PHILOSOPHY_PILLARS.map((pillar) => (
                <li
                  key={pillar.step}
                  className="relative overflow-clip rounded-2xl border border-metal-hairline bg-metal-surface p-6 shadow-metal"
                >
                  <div
                    className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-water-abyss via-water-ocean to-metal-silver"
                    aria-hidden="true"
                  />
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold tracking-widest text-water-ocean">
                      {pillar.step}
                    </span>
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-water-foam text-water-ocean border border-water-ocean/15">
                      <PhilosophyIcon icon={pillar.icon} className="h-4 w-4" />
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-water-abyss">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-metal-steel">
                    {pillar.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Cross-Functional Capabilities & Architecture Diagram */}
        <section
          id="capabilities"
          className="border-b border-metal-hairline bg-metal-surface py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-water-ocean">
                    Cross-Functional Capabilities
                  </p>
                  <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-water-abyss">
                    Operations, Quality Validation &amp; Industry 4.0 Depth
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-metal-steel">
                    Bridging shop-floor manufacturing reality, commissioning &amp; qualification
                    rigor, enterprise systems architecture, and modern AI delivery—enabling faster,
                    audit-ready adoption across Life Sciences teams.
                  </p>
                </div>

                <CrossFunctionalDiagram />
              </div>

              <div className="lg:col-span-7">
                <ul className="grid gap-4 sm:grid-cols-2" role="list">
                  {CAPABILITIES.map((cap) => (
                    <li
                      key={cap.title}
                      className={`rounded-2xl border p-5 ${
                        cap.featured
                          ? 'sm:col-span-2 border-water-ocean/30 bg-water-foam/65 shadow-metal'
                          : 'border-metal-hairline bg-metal-canvas'
                      }`}
                    >
                      <div className="flex items-start gap-3.5">
                        <span
                          className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                            cap.featured
                              ? 'bg-water-abyss text-sky-300'
                              : 'bg-metal-surface text-water-ocean border border-metal-hairline'
                          }`}
                        >
                          <DomainIcon icon={cap.icon} className="h-5 w-5" />
                        </span>
                        <div>
                          <h3 className="font-display text-lg font-bold tracking-tight text-water-abyss">
                            {cap.title}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-metal-steel">
                            {cap.detail}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Ongoing Personal Projects Showcase (Final Showcase Section) */}
        <section id="projects" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-water-ocean">
                Ongoing Personal Projects
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-water-abyss sm:text-4xl">
                Live Apps &amp; Media Channels
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-metal-steel sm:text-base">
                Independent products and channels actively built and maintained—putting bioprocess
                analytics, open-data storytelling, geospatial UX, and structured communication into
                live practice.
              </p>
            </div>

            {/* Scalable Filter Controls with Icons */}
            <div
              className="balanced-pills gap-2"
              role="group"
              aria-label="Filter ongoing personal projects by category"
            >
              {filterCategories.map((category) => {
                const isActive = activeFilter === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveFilter(category)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition-colors min-h-[38px] ${
                      isActive
                        ? 'bg-water-abyss text-metal-canvas shadow-sm'
                        : 'border border-metal-hairline bg-metal-surface text-metal-steel hover:border-water-ocean/40 hover:text-water-abyss'
                    }`}
                  >
                    <CategoryIcon category={category} className="h-3.5 w-3.5" />
                    <span>{category}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <ul className="mt-10 space-y-7" role="list">
            {visibleProjects.map((project) => {
              const isChannel = project.category === 'Media & Education';
              return (
                <li
                  key={project.id}
                  className="card-lift rounded-2xl border border-metal-hairline bg-metal-surface p-5 sm:p-7 lg:p-8 shadow-metal hover:border-water-ocean/35 hover:shadow-metal-hover"
                >
                  <article className="grid gap-7 lg:grid-cols-12 lg:items-center">
                    {/* Visual Showcase Preview */}
                    <div className="lg:col-span-5">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={project.accessibleCta}
                        className="block rounded-xl focus-visible:outline-offset-4"
                      >
                        <ProjectVisual visual={project.visual} title={project.title} />
                      </a>
                    </div>

                    {/* Executive Copy */}
                    <div className="lg:col-span-7 flex flex-col justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5 text-xs">
                          <span className="font-mono font-semibold text-metal-silver">
                            {project.indexLabel}
                          </span>
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-water-foam px-2.5 py-1 font-semibold text-water-ocean border border-water-ocean/20">
                            <span
                              className="h-1.5 w-1.5 rounded-full bg-water-current"
                              aria-hidden="true"
                            />
                            {project.status}
                          </span>
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-metal-mist px-2.5 py-1 font-medium text-water-abyss border border-metal-hairline">
                            <CategoryIcon category={project.category} className="h-3 w-3 text-water-ocean" />
                            <span>{project.category}</span>
                          </span>
                          <span className="text-metal-steel font-medium">
                            {project.formatLabel}
                          </span>
                        </div>

                        <h3 className="mt-3 font-display text-2xl font-bold tracking-[-0.02em] text-water-abyss sm:text-[1.75rem]">
                          {project.title}
                        </h3>
                        <p className="mt-1 text-sm font-semibold text-water-ocean">
                          {project.subtitle}
                        </p>
                        <p className="mt-3.5 text-sm leading-relaxed text-metal-steel sm:text-[15px]">
                          {project.summary}
                        </p>

                        <ul className="mt-4 space-y-2" role="list">
                          {project.highlights.map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-2.5 text-sm text-water-abyss/85"
                            >
                              <CheckCircle2
                                className="mt-0.5 h-4 w-4 shrink-0 text-water-ocean"
                                aria-hidden="true"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-metal-hairline/80 pt-5">
                        <ul className="balanced-pills gap-2" role="list">
                          {project.tags.map((tag) => (
                            <li
                              key={tag}
                              className="rounded-md bg-metal-canvas px-2.5 py-1 text-xs font-medium text-metal-steel border border-metal-hairline"
                            >
                              {tag}
                            </li>
                          ))}
                        </ul>

                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={project.accessibleCta}
                          className="inline-flex items-center gap-2 rounded-full bg-water-abyss px-5 py-2.5 text-sm font-semibold text-metal-canvas transition-colors hover:bg-water-ocean min-h-[44px] shrink-0"
                        >
                          {isChannel && <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />}
                          <span>{project.ctaLabel}</span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>
        </section>

        {/* Closing LinkedIn-Only Contact Callout */}
        <section className="mx-auto max-w-6xl px-5 pb-16 sm:px-8 sm:pb-20">
          <div className="abyss-water-banner rounded-3xl border border-metal-silver/20 px-6 py-10 text-metal-canvas sm:px-10 sm:py-12 lg:flex lg:items-center lg:justify-between lg:gap-10">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-sky-300">
                Let&apos;s Connect
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-[-0.02em] text-white sm:text-3xl">
                Open to Digital &amp; AI Advisory, Part-Time Consulting &amp; Industry Exchange
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                Interested in collaborating on Life Sciences digital transformation, C&amp;Q / CSV
                modernization, MES/ERP integration, or pragmatic AI adoption? Connect directly with
                me on LinkedIn.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3 lg:mt-0 lg:shrink-0">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-water-abyss transition-colors hover:bg-water-glacier min-h-[44px]"
              >
                <Linkedin className="h-4 w-4 text-water-ocean" aria-hidden="true" />
                <span>Connect on LinkedIn</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer (LinkedIn & YouTube Only — No Email, No GitHub) */}
      <footer className="border-t border-metal-hairline bg-metal-surface py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 text-xs text-metal-steel sm:flex-row sm:px-8">
          <p>
            © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location}
          </p>
          <nav aria-label="Social links">
            <ul className="flex items-center gap-6 font-medium">
              <li>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2 transition-colors hover:text-water-abyss"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2 transition-colors hover:text-water-abyss"
                >
                  Tell Me How (YouTube)
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </footer>
    </div>
  );
}

export default App;
