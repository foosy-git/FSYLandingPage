import { lazy, Suspense, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Compass,
  Linkedin,
  MapPin,
  Play,
} from 'lucide-react';
import {
  EXPERIENCE_TIMELINE,
  PHILOSOPHY_PILLARS,
  PROFILE,
  PROJECTS,
  type ProjectCategory,
} from './data/projects';
import { ProjectVisual } from './components/ProjectVisual';
import {
  CategoryIcon,
  HeroIsometricVisual,
  PhilosophyVisual,
  StageVisual,
  StatIcon,
} from './components/DomainVisuals';
import { trackOutboundClick, trackPageView } from './lib/tracker';

const AnalyticsDashboard = lazy(() =>
  import('./components/AnalyticsDashboard').then((m) => ({
    default: m.AnalyticsDashboard,
  })),
);

type FilterValue = 'All' | ProjectCategory;

export function App() {
  const isInsightsRoute =
    typeof window !== 'undefined' &&
    window.location.pathname.replace(/\/+$/, '') === '/insights';

  const filterCategories = useMemo<FilterValue[]>(() => {
    const unique = Array.from(new Set(PROJECTS.map((p) => p.category)));
    return ['All', ...unique];
  }, []);

  const [activeFilter, setActiveFilter] = useState<FilterValue>('All');
  const [showAllDetails, setShowAllDetails] = useState(false);

  useEffect(() => {
    if (!isInsightsRoute) {
      trackPageView();
    }
  }, [isInsightsRoute]);

  const visibleProjects = useMemo(
    () =>
      activeFilter === 'All'
        ? PROJECTS
        : PROJECTS.filter((p) => p.category === activeFilter),
    [activeFilter],
  );

  if (isInsightsRoute) {
    return (
      <Suspense
        fallback={
          <div className="min-h-dvh flex items-center justify-center bg-metal-canvas text-sm text-metal-steel">
            Loading private insights…
          </div>
        }
      >
        <AnalyticsDashboard />
      </Suspense>
    );
  }

  return (
    <div className="min-h-dvh flex flex-col bg-metal-canvas text-water-abyss">
      <a href="#main-content" className="skip-link visually-hidden">
        Skip to main content
      </a>

      {/* Sticky Platinum & Abyssal Header */}
      <header className="sticky top-0 z-40 border-b border-metal-hairline/90 bg-metal-surface/90 backdrop-blur-md">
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
                <a href="#experience" className="py-2 transition-colors hover:text-water-abyss">
                  Experience
                </a>
              </li>
              <li>
                <a href="#approach" className="py-2 transition-colors hover:text-water-abyss">
                  Approach
                </a>
              </li>
              <li>
                <a href="#projects" className="py-2 transition-colors hover:text-water-abyss">
                  Personal Projects
                </a>
              </li>
            </ul>
          </nav>

          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackOutboundClick('linkedin-header')}
            className="inline-flex items-center gap-2 rounded-full bg-water-abyss px-4 py-2.5 text-xs sm:text-sm font-semibold text-metal-canvas transition-colors hover:bg-water-ocean min-h-[44px]"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
            <span>LinkedIn</span>
            <ArrowUpRight className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
          </a>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* 1. Visual-First Hero */}
        <section className="relative border-b border-metal-hairline water-metal-hero">
          <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16 lg:py-18">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <div className="animate-editorial-in inline-flex flex-wrap items-center gap-2 rounded-full border border-metal-hairline bg-metal-surface/95 px-3.5 py-1.5 text-xs font-medium text-metal-steel shadow-sm">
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
                  className="animate-editorial-delay-1 mt-5 font-display text-4xl font-extrabold tracking-[-0.03em] text-water-abyss sm:text-5xl lg:leading-[1.08] text-balance"
                >
                  {PROFILE.heroLead}
                </h1>

                <p className="animate-editorial-delay-2 mt-4 max-w-xl text-base leading-relaxed text-metal-steel sm:text-lg">
                  {PROFILE.heroBio}
                </p>

                <div className="animate-editorial-delay-2 mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackOutboundClick('linkedin-hero')}
                    className="inline-flex items-center gap-2 rounded-full bg-water-abyss px-5 py-3 text-sm font-semibold text-metal-canvas shadow-metal transition-colors hover:bg-water-ocean min-h-[44px]"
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
                    <span>Personal Projects</span>
                  </a>
                </div>

                {/* Compact 3-Metric Strip */}
                <div className="mt-8 grid grid-cols-3 gap-3 border-t border-metal-hairline pt-6">
                  {PROFILE.stats.map((stat, idx) => (
                    <div key={stat.label} className="flex items-start gap-2.5">
                      <span className="mt-0.5 hidden sm:inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-water-foam text-water-ocean border border-water-ocean/15">
                        <StatIcon index={idx} className="h-3.5 w-3.5" />
                      </span>
                      <div>
                        <div className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-water-abyss">
                          {stat.value}
                        </div>
                        <div className="text-xs text-metal-steel">{stat.label}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Simpler Water & Metal 3D Hero Sculpture with Left-Aligned Legend */}
              <div className="lg:col-span-6 animate-editorial-delay-2">
                <HeroIsometricVisual />
              </div>
            </div>
          </div>
        </section>

        {/* 2. Left-to-Right Experience Roadmap with Single Overall Details Toggle */}
        <section id="experience" className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-water-ocean">
                Career Progression · 2014 – Present
              </p>
              <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.025em] text-water-abyss">
                Experience Roadmap
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                aria-expanded={showAllDetails}
                aria-controls="experience-roadmap-grid"
                onClick={() => setShowAllDetails((prev) => !prev)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-colors min-h-[40px] ${
                  showAllDetails
                    ? 'bg-water-abyss text-metal-canvas shadow-sm'
                    : 'border border-metal-hairline bg-metal-surface text-water-abyss hover:border-water-ocean/45 hover:bg-water-foam'
                }`}
              >
                <span>{showAllDetails ? 'Hide Details' : 'View Details'}</span>
                {showAllDetails ? (
                  <ChevronUp className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <ChevronDown className="h-4 w-4" aria-hidden="true" />
                )}
              </button>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-water-ocean underline decoration-water-ocean/35 underline-offset-4 transition-colors hover:text-water-abyss hover:decoration-water-abyss min-h-[40px]"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Left-to-Right Visual Timeline Track (Desktop) */}
          <div
            className="relative mt-9 hidden lg:grid lg:grid-cols-4 gap-5 items-center"
            aria-hidden="true"
          >
            {/* Continuous gradient progress line from Stage 01 to Stage 04 */}
            <div className="pointer-events-none absolute left-8 right-8 top-4 h-[2px] bg-gradient-to-r from-metal-silver via-water-ocean to-water-current" />

            {EXPERIENCE_TIMELINE.map((stage, idx) => (
              <div key={`track-${stage.id}`} className="relative flex flex-col items-start">
                <div className="flex w-full items-center justify-between">
                  <div className="relative z-10 flex items-center gap-2.5 bg-metal-canvas pr-3">
                    <span
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-full font-mono text-xs font-bold ring-4 ring-metal-canvas ${
                        stage.current
                          ? 'bg-water-abyss text-sky-300 shadow-[0_0_0_2px_rgba(2,132,199,0.28)]'
                          : 'bg-metal-surface text-water-ocean border border-water-ocean/45'
                      }`}
                    >
                      {stage.stageNumber}
                    </span>
                    <span className="font-mono text-xs font-semibold text-water-abyss">
                      {stage.period}
                    </span>
                  </div>
                  {idx < EXPERIENCE_TIMELINE.length - 1 && (
                    <ArrowRight className="relative z-10 h-4 w-4 text-water-ocean bg-metal-canvas" />
                  )}
                </div>
                {/* Vertical connector stem into the card below */}
                <div className="ml-4 h-4 w-[2px] bg-metal-hairline" />
              </div>
            ))}
          </div>

          {/* Chronological 01 -> 04 Cards */}
          <ol
            id="experience-roadmap-grid"
            className="mt-7 lg:mt-0 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {EXPERIENCE_TIMELINE.map((stage) => (
              <li
                key={stage.id}
                className={`card-lift flex flex-col overflow-clip rounded-2xl border bg-metal-surface shadow-metal ${
                  stage.current
                    ? 'border-water-ocean/40 hover:shadow-metal-hover'
                    : 'border-metal-hairline hover:border-water-ocean/35 hover:shadow-metal-hover'
                }`}
              >
                <StageVisual stage={stage} />

                <div className="flex flex-1 flex-col p-4">
                  <div className="font-mono text-xs font-semibold text-water-ocean lg:hidden">
                    {stage.stageNumber} · {stage.period}
                  </div>
                  <h3 className="mt-1 lg:mt-0 font-display text-base font-bold tracking-tight text-water-abyss">
                    {stage.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-metal-steel">{stage.roleShort}</p>

                  <ul className="balanced-pills mt-3 gap-1.5" role="list">
                    {stage.chips.map((chip) => (
                      <li
                        key={chip}
                        className="rounded-md bg-metal-mist px-2 py-0.5 text-xs font-medium text-water-abyss border border-metal-hairline/70"
                      >
                        {chip}
                      </li>
                    ))}
                  </ul>

                  {showAllDetails && (
                    <ul
                      className="mt-3.5 space-y-2 border-t border-metal-hairline pt-3 text-xs leading-relaxed text-metal-steel"
                      role="list"
                    >
                      {stage.details.map((line) => (
                        <li key={line} className="flex items-start gap-1.5">
                          <span
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-water-ocean"
                            aria-hidden="true"
                          />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* 3. Visual Philosophy Strip */}
        <section
          id="approach"
          className="border-y border-metal-hairline bg-metal-mist/65 py-12 sm:py-14"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="mx-auto max-w-xl text-center">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-water-ocean">
                Operating Philosophy
              </p>
              <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.025em] text-water-abyss">
                Eliminate · Simplify · Automate
              </h2>
            </div>

            <ol className="mt-8 grid gap-5 md:grid-cols-3">
              {PHILOSOPHY_PILLARS.map((pillar) => (
                <li
                  key={pillar.step}
                  className="relative overflow-clip rounded-2xl border border-metal-hairline bg-metal-surface p-5 text-center shadow-metal"
                >
                  <div
                    className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-water-abyss via-water-ocean to-metal-silver"
                    aria-hidden="true"
                  />
                  <PhilosophyVisual icon={pillar.icon} />
                  <div className="mt-3 font-mono text-xs font-semibold text-water-ocean">
                    {pillar.step}
                  </div>
                  <h3 className="mt-0.5 font-display text-lg font-bold tracking-tight text-water-abyss">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-metal-steel">
                    {pillar.caption}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 4. Visual-First 2x2 Ongoing Personal Projects Gallery */}
        <section id="projects" className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-water-ocean">
                Ongoing Personal Projects
              </p>
              <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.025em] text-water-abyss">
                Live Apps &amp; Media Channels
              </h2>
            </div>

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

          <ul className="mt-8 grid gap-6 md:grid-cols-2" role="list">
            {visibleProjects.map((project) => {
              const isChannel = project.category === 'Media & Education';
              return (
                <li
                  key={project.id}
                  className="card-lift group flex flex-col justify-between overflow-clip rounded-2xl border border-metal-hairline bg-metal-surface shadow-metal hover:border-water-ocean/35 hover:shadow-metal-hover"
                >
                  <div>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={project.accessibleCta}
                      onClick={() => trackOutboundClick(project.id)}
                      className="block focus-visible:outline-offset-[-3px]"
                    >
                      <ProjectVisual project={project} />
                    </a>

                    <div className="p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-water-foam px-2.5 py-0.5 font-semibold text-water-ocean border border-water-ocean/20">
                          <CategoryIcon category={project.category} className="h-3 w-3" />
                          <span>{project.category}</span>
                        </span>
                        <span className="font-mono text-[11px] font-medium text-metal-steel">
                          {project.sourceLabel}
                        </span>
                      </div>

                      <h3 className="mt-2.5 font-display text-xl font-bold tracking-tight text-water-abyss">
                        {project.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-metal-steel">
                        {project.summary}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-metal-hairline/80 bg-metal-canvas px-5 py-3.5">
                    <ul className="balanced-pills gap-1.5" role="list">
                      {project.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-md bg-metal-surface px-2 py-0.5 text-xs font-medium text-metal-steel border border-metal-hairline"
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
                      onClick={() => trackOutboundClick(project.id)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-water-abyss px-4 py-2 text-xs font-semibold text-metal-canvas transition-colors hover:bg-water-ocean min-h-[38px] shrink-0"
                    >
                      {isChannel && <Play className="h-3 w-3 fill-current" aria-hidden="true" />}
                      <span>{project.ctaLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        {/* 5. Closing LinkedIn-Only Contact Callout */}
        <section className="mx-auto max-w-6xl px-5 pb-14 sm:px-8 sm:pb-16">
          <div className="abyss-water-banner rounded-3xl border border-metal-silver/20 px-6 py-9 text-metal-canvas sm:px-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-sky-300">
                Let&apos;s Connect
              </p>
              <h2 className="mt-2 font-display text-xl sm:text-2xl font-bold leading-snug tracking-[-0.02em] text-white">
                Open to part-time consulting and collaboration in integrated AI/digital solution
                development, as well as manufacturing systems deployment and reporting.
              </h2>
            </div>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackOutboundClick('linkedin-cta')}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-water-abyss transition-colors hover:bg-water-glacier min-h-[44px] shrink-0"
            >
              <Linkedin className="h-4 w-4 text-water-ocean" aria-hidden="true" />
              <span>Connect on LinkedIn</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-metal-hairline bg-metal-surface py-7">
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
                  onClick={() => trackOutboundClick('linkedin-footer')}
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
                  onClick={() => trackOutboundClick('youtube-footer')}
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
