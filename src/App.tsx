import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Compass,
  Linkedin,
  Mail,
  Play,
  Sparkles,
  CheckCircle2,
  MapPin,
} from 'lucide-react';
import {
  CAPABILITIES,
  CREDENTIALS,
  EXPERIENCE_TIMELINE,
  PHILOSOPHY_PILLARS,
  PROFILE,
  PROJECTS,
  type ProjectCategory,
} from './data/projects';
import { ProjectVisual } from './components/ProjectVisual';

type FilterValue = 'All' | ProjectCategory;

export function App() {
  const flagshipProjects = useMemo(
    () => PROJECTS.filter((p) => p.tier === 'flagship'),
    [],
  );
  const experimentProjects = useMemo(
    () => PROJECTS.filter((p) => p.tier === 'experiment'),
    [],
  );

  const filterCategories = useMemo<FilterValue[]>(() => {
    const unique = Array.from(new Set(flagshipProjects.map((p) => p.category)));
    return ['All', ...unique];
  }, [flagshipProjects]);

  const [activeFilter, setActiveFilter] = useState<FilterValue>('All');

  const visibleFlagships = useMemo(
    () =>
      activeFilter === 'All'
        ? flagshipProjects
        : flagshipProjects.filter((p) => p.category === activeFilter),
    [activeFilter, flagshipProjects],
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
                  href="#projects"
                  className="py-2 transition-colors hover:text-water-abyss"
                >
                  Projects
                </a>
              </li>
              <li>
                <a
                  href="#experiments"
                  className="py-2 transition-colors hover:text-water-abyss"
                >
                  Experiments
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
                  href="#experience"
                  className="py-2 transition-colors hover:text-water-abyss"
                >
                  Experience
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
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-full bg-water-abyss px-6 py-3 text-sm font-semibold text-metal-canvas shadow-metal transition-colors hover:bg-water-ocean min-h-[44px]"
                >
                  <Compass className="h-4 w-4" aria-hidden="true" />
                  <span>Explore Live Projects</span>
                </a>

                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-metal-hairline bg-metal-surface px-5 py-3 text-sm font-semibold text-water-abyss transition-colors hover:border-water-ocean/45 hover:bg-water-foam min-h-[44px]"
                >
                  <Linkedin className="h-4 w-4 text-water-ocean" aria-hidden="true" />
                  <span>Connect on LinkedIn</span>
                  <ArrowUpRight className="h-4 w-4 text-metal-silver" aria-hidden="true" />
                </a>

                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold text-metal-steel transition-colors hover:bg-metal-mist hover:text-water-abyss min-h-[44px]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Email</span>
                </a>
              </div>
            </div>

            {/* Executive Credibility Strip */}
            <div className="mt-12 grid gap-6 border-t border-metal-hairline pt-8 sm:grid-cols-3">
              {PROFILE.stats.map((stat) => (
                <div key={stat.label}>
                  <div className="font-display text-xl font-bold tracking-tight text-water-abyss sm:text-2xl">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-sm text-metal-steel">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-metal-steel">
              <span className="font-mono text-[11px] uppercase tracking-widest text-metal-silver">
                Industry &amp; Client Experience Across
              </span>
              <ul className="flex flex-wrap items-center gap-x-3 gap-y-1.5" role="list">
                {PROFILE.organizations.map((org) => (
                  <li
                    key={org}
                    className="rounded-md bg-metal-surface px-2.5 py-1 text-water-abyss border border-metal-hairline font-semibold shadow-sm"
                  >
                    {org}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Flagship Projects Showcase */}
        <section id="projects" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-water-ocean">
                Flagship Portfolio
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-water-abyss sm:text-4xl">
                Live Apps &amp; Media Channels
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-metal-steel sm:text-base">
                Independent products and channels actively built and maintained—demonstrating
                end-to-end execution across bioprocess analytics, open data, geospatial UX, and
                structured communication.
              </p>
            </div>

            {/* Scalable Filter Controls */}
            <div
              className="balanced-pills gap-2"
              role="group"
              aria-label="Filter flagship projects by category"
            >
              {filterCategories.map((category) => {
                const isActive = activeFilter === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveFilter(category)}
                    className={`rounded-full px-3.5 py-2 text-xs font-semibold transition-colors min-h-[38px] ${
                      isActive
                        ? 'bg-water-abyss text-metal-canvas shadow-sm'
                        : 'border border-metal-hairline bg-metal-surface text-metal-steel hover:border-water-ocean/40 hover:text-water-abyss'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <ul className="mt-10 space-y-7" role="list">
            {visibleFlagships.map((project) => {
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
                          <span className="rounded-full bg-metal-mist px-2.5 py-1 font-medium text-water-abyss border border-metal-hairline">
                            {project.category}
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

        {/* Experiments & Sandbox */}
        <section
          id="experiments"
          className="border-y border-metal-hairline bg-metal-mist/75 py-14 sm:py-16"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-metal-steel">
                Experiments &amp; Archive
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-[-0.02em] text-water-abyss sm:text-3xl">
                Focused Prototypes &amp; Sandbox Utilities
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-metal-steel">
                Compact builds created to explore new interaction patterns, rapid prototyping, and
                everyday ideas.
              </p>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {experimentProjects.map((item) => (
                <article
                  key={item.id}
                  className="card-lift flex flex-col justify-between rounded-2xl border border-metal-hairline bg-metal-surface p-6 shadow-metal hover:border-water-ocean/35 hover:shadow-metal-hover"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-water-foam px-2.5 py-1 text-xs font-semibold text-water-ocean border border-water-ocean/15">
                        <Sparkles className="h-3.5 w-3.5 text-water-ocean" aria-hidden="true" />
                        {item.status}
                      </span>
                      <span className="text-xs font-medium text-metal-steel">{item.category}</span>
                    </div>

                    <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-water-abyss">
                      {item.title}
                    </h3>
                    <p className="mt-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-water-ocean">
                      {item.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-metal-steel">{item.summary}</p>

                    <div className="mt-4">
                      <ProjectVisual visual={item.visual} title={item.title} />
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-metal-hairline/80 pt-4">
                    <span className="font-mono text-xs font-medium text-metal-steel truncate">
                      {item.domainLabel}
                    </span>
                    <a
                      href={item.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.accessibleCta}
                      className="inline-flex items-center gap-1.5 rounded-full border border-metal-hairline bg-metal-canvas px-4 py-2 text-xs font-semibold text-water-abyss transition-colors hover:border-water-abyss hover:bg-water-abyss hover:text-metal-canvas min-h-[40px] shrink-0"
                    >
                      <span>{item.ctaLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              ))}

              {/* Subtle Pipeline Card signalling ongoing builds */}
              <div className="flex flex-col justify-between rounded-2xl border border-dashed border-metal-silver/70 bg-metal-surface/65 p-6">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-metal-surface px-2.5 py-1 text-xs font-semibold text-metal-steel border border-metal-hairline">
                    Ongoing Pipeline
                  </span>
                  <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-water-abyss">
                    More Projects in Progress
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-metal-steel">
                    This portfolio is actively updated as new analytics tools, AI workflow
                    experiments, and practical digital utilities launch. Follow along on LinkedIn
                    for release notes and industry insights.
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-metal-hairline/80">
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-water-ocean underline decoration-water-ocean/35 underline-offset-4 transition-colors hover:text-water-abyss hover:decoration-water-abyss min-h-[40px]"
                  >
                    <span>Follow updates on LinkedIn</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Philosophy: Eliminate · Simplify · Automate */}
        <section id="approach" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-water-ocean">
              Operating Philosophy
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-water-abyss sm:text-4xl">
              Eliminate · Simplify · Automate
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-metal-steel sm:text-base">
              The same discipline that guides enterprise digital transformation in regulated
              biopharma shapes every independent product listed above.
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
                <span className="font-mono text-xs font-semibold tracking-widest text-water-ocean">
                  {pillar.step}
                </span>
                <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-water-abyss">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-metal-steel">{pillar.description}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Industry Background, Capabilities & Experience Timeline */}
        <section
          id="experience"
          className="border-t border-metal-hairline bg-metal-surface py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-water-ocean">
                  Experience &amp; Domain Depth
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-water-abyss">
                  Bridging Operations, Validation &amp; Modern AI
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-metal-steel">
                  Over 12 years across global pharmaceutical and biotech manufacturing—spanning
                  quality validation (C&amp;Q protocol review &amp; CSV), downstream operations,
                  multi-site MES/SAP integration, and digital &amp; AI consulting.
                </p>
                <div className="mt-6">
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-water-ocean underline decoration-water-ocean/35 underline-offset-4 hover:text-water-abyss hover:decoration-water-abyss min-h-[40px]"
                  >
                    <span>View full profile on LinkedIn</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-8">
                <ul className="grid gap-4 sm:grid-cols-2" role="list">
                  {CAPABILITIES.map((cap) => (
                    <li
                      key={cap.title}
                      className="rounded-xl border border-metal-hairline bg-metal-canvas p-5"
                    >
                      <h3 className="font-display text-lg font-bold tracking-tight text-water-abyss">
                        {cap.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-metal-steel">{cap.detail}</p>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 rounded-xl border border-metal-hairline bg-metal-mist/65 p-5">
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-metal-steel">
                    Education &amp; Certifications
                  </h3>
                  <ul className="balanced-pills mt-3 gap-2" role="list">
                    {CREDENTIALS.map((cred) => (
                      <li
                        key={cred}
                        className="rounded-full bg-metal-surface px-3 py-1.5 text-xs font-medium text-water-abyss border border-metal-hairline"
                      >
                        {cred}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Summarized Career Timeline Grouped by Key Area */}
            <div className="mt-14 border-t border-metal-hairline pt-12">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-water-ocean">
                    Career Arc · 2014 – Present
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-bold tracking-[-0.02em] text-water-abyss sm:text-3xl">
                    Experience Grouped by Key Area
                  </h3>
                </div>
                <p className="font-mono text-xs text-metal-steel">
                  Singapore · Global US / EU Programs
                </p>
              </div>

              <ol className="mt-8 grid gap-6 lg:grid-cols-3">
                {EXPERIENCE_TIMELINE.map((stage) => (
                  <li
                    key={stage.period}
                    className="flex flex-col justify-between rounded-2xl border border-metal-hairline bg-metal-canvas p-6 shadow-metal"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-semibold text-water-ocean">
                          {stage.period}
                        </span>
                        {stage.current ? (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-water-foam px-2.5 py-0.5 text-[11px] font-semibold text-water-ocean border border-water-ocean/20">
                            <span
                              className="h-1.5 w-1.5 rounded-full bg-water-current"
                              aria-hidden="true"
                            />
                            Current
                          </span>
                        ) : (
                          <span className="rounded-full bg-metal-surface px-2.5 py-0.5 text-[11px] font-medium text-metal-steel border border-metal-hairline">
                            {stage.area}
                          </span>
                        )}
                      </div>

                      <h4 className="mt-3 font-display text-xl font-bold tracking-tight text-water-abyss">
                        {stage.title}
                      </h4>

                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {stage.organizations.map((org) => (
                          <span
                            key={org}
                            className="rounded-md bg-metal-surface px-2 py-0.5 font-mono text-[11px] font-medium text-water-abyss border border-metal-hairline"
                          >
                            {org}
                          </span>
                        ))}
                      </div>

                      <p className="mt-3.5 text-sm leading-relaxed text-metal-steel">
                        {stage.summary}
                      </p>
                    </div>

                    <ul
                      className="mt-4 space-y-2 border-t border-metal-hairline/80 pt-4"
                      role="list"
                    >
                      {stage.keyFocus.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2 text-xs leading-relaxed text-water-abyss/85"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-water-ocean"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* Closing Contact Callout */}
        <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="abyss-water-banner rounded-3xl border border-metal-silver/20 px-6 py-10 text-metal-canvas sm:px-10 sm:py-12 lg:flex lg:items-center lg:justify-between lg:gap-10">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-sky-300">
                Let&apos;s Connect
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-[-0.02em] text-white sm:text-3xl">
                Open to Digital &amp; AI Advisory, Part-Time Consulting &amp; Industry Exchange
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                Interested in collaborating on Life Sciences digital transformation, pragmatic AI
                adoption, or data products? Reach out directly on LinkedIn or via email.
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
                <span>Message on LinkedIn</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-slate-400/35 px-5 py-3 text-sm font-semibold text-slate-100 transition-colors hover:bg-white/10 min-h-[44px]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{PROFILE.email}</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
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
              <li>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="py-2 transition-colors hover:text-water-abyss"
                >
                  Email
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
