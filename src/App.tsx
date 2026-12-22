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
    <div className="min-h-dvh flex flex-col bg-paper text-forest">
      <a href="#main-content" className="skip-link visually-hidden">
        Skip to main content
      </a>

      {/* Sticky Editorial Header */}
      <header className="sticky top-0 z-40 border-b border-forest/10 bg-paper/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a
            href="#top"
            className="inline-flex items-center gap-3 text-forest no-underline group min-h-[44px]"
          >
            <span
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-forest text-paper font-serif text-xs font-semibold tracking-wider border border-forest/20 transition-colors group-hover:bg-forest-light"
              aria-hidden="true"
            >
              {PROFILE.monogram}
            </span>
            <span className="font-serif text-base font-semibold tracking-tight text-forest">
              {PROFILE.name}
            </span>
          </a>

          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-7 text-sm font-medium text-forest/75">
              <li>
                <a
                  href="#projects"
                  className="py-2 transition-colors hover:text-forest"
                >
                  Projects
                </a>
              </li>
              <li>
                <a
                  href="#experiments"
                  className="py-2 transition-colors hover:text-forest"
                >
                  Experiments
                </a>
              </li>
              <li>
                <a
                  href="#approach"
                  className="py-2 transition-colors hover:text-forest"
                >
                  Approach
                </a>
              </li>
              <li>
                <a
                  href="#experience"
                  className="py-2 transition-colors hover:text-forest"
                >
                  Background
                </a>
              </li>
            </ul>
          </nav>

          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-forest px-4 py-2.5 text-xs sm:text-sm font-semibold text-paper transition-colors hover:bg-forest-light min-h-[44px]"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
            <span>LinkedIn</span>
            <ArrowUpRight className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
          </a>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Hero Section */}
        <section className="relative border-b border-forest/10 editorial-grid-bg">
          <div className="mx-auto max-w-6xl px-5 pt-14 pb-14 sm:px-8 sm:pt-20 sm:pb-18 lg:pt-24 lg:pb-20">
            <div className="max-w-4xl">
              <div className="animate-editorial-in inline-flex flex-wrap items-center gap-2.5 rounded-full border border-forest/12 bg-white/85 px-3.5 py-1.5 text-xs font-medium text-forest/85 shadow-sm">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                  {PROFILE.location}
                </span>
                <span className="text-forest/30" aria-hidden="true">
                  ·
                </span>
                <span>{PROFILE.roleBadge}</span>
              </div>

              <h1
                id="main-content"
                tabIndex={-1}
                className="animate-editorial-delay-1 mt-6 font-serif text-4xl font-semibold tracking-tight text-forest sm:text-5xl lg:text-[3.5rem] lg:leading-[1.1] text-balance"
              >
                {PROFILE.heroLead}
              </h1>

              <p className="animate-editorial-delay-2 mt-6 max-w-3xl text-base leading-relaxed text-forest/80 sm:text-lg sm:leading-relaxed">
                {PROFILE.heroBio}
              </p>

              <div className="animate-editorial-delay-2 mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-paper shadow-editorial transition-colors hover:bg-forest-light min-h-[44px]"
                >
                  <Compass className="h-4 w-4" aria-hidden="true" />
                  <span>Explore Live Projects</span>
                </a>

                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-forest/20 bg-white px-5 py-3 text-sm font-semibold text-forest transition-colors hover:border-forest/40 hover:bg-sand-light min-h-[44px]"
                >
                  <Linkedin className="h-4 w-4 text-forest/80" aria-hidden="true" />
                  <span>Connect on LinkedIn</span>
                  <ArrowUpRight className="h-4 w-4 opacity-60" aria-hidden="true" />
                </a>

                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold text-forest/80 transition-colors hover:bg-sand-light hover:text-forest min-h-[44px]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Email</span>
                </a>
              </div>
            </div>

            {/* Executive Credibility Strip */}
            <div className="mt-12 grid gap-6 border-t border-forest/12 pt-8 sm:grid-cols-3">
              {PROFILE.stats.map((stat) => (
                <div key={stat.label}>
                  <div className="font-serif text-xl font-semibold text-forest sm:text-2xl">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-sm text-forest/70">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-forest/65">
              <span className="uppercase tracking-widest text-forest/50">
                Industry Experience Across
              </span>
              <ul className="flex flex-wrap items-center gap-x-4 gap-y-1.5" role="list">
                {PROFILE.organizations.map((org) => (
                  <li
                    key={org}
                    className="rounded-md bg-sand-light/90 px-2.5 py-1 text-forest/85 border border-forest/8 font-semibold"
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
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-terracotta">
                Flagship Portfolio
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-forest sm:text-4xl">
                Live Apps &amp; Media Channels
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-forest/75 sm:text-base">
                Independent products and channels actively built and maintained—demonstrating
                end-to-end execution across analytics, geospatial UX, and structured communication.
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
                        ? 'bg-forest text-paper'
                        : 'border border-forest/15 bg-white text-forest/75 hover:border-forest/35 hover:text-forest'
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
                  className="card-lift rounded-2xl border border-forest/12 bg-white p-5 sm:p-7 lg:p-8 shadow-editorial hover:border-forest/25 hover:shadow-editorial-hover"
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

                    {/* Editorial Copy */}
                    <div className="lg:col-span-7 flex flex-col justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5 text-xs">
                          <span className="font-mono font-semibold text-forest/45">
                            {project.indexLabel}
                          </span>
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-950/5 px-2.5 py-1 font-semibold text-emerald-900 border border-emerald-900/15">
                            <span
                              className="h-1.5 w-1.5 rounded-full bg-emerald-700"
                              aria-hidden="true"
                            />
                            {project.status}
                          </span>
                          <span className="rounded-full bg-sand-light px-2.5 py-1 font-medium text-forest/80 border border-forest/8">
                            {project.category}
                          </span>
                          <span className="text-forest/55 font-medium">
                            {project.formatLabel}
                          </span>
                        </div>

                        <h3 className="mt-3 font-serif text-2xl font-semibold tracking-tight text-forest sm:text-[1.75rem]">
                          {project.title}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-terracotta">
                          {project.subtitle}
                        </p>
                        <p className="mt-3.5 text-sm leading-relaxed text-forest/80 sm:text-[15px]">
                          {project.summary}
                        </p>

                        <ul className="mt-4 space-y-2" role="list">
                          {project.highlights.map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-2.5 text-sm text-forest/80"
                            >
                              <CheckCircle2
                                className="mt-0.5 h-4 w-4 shrink-0 text-forest/55"
                                aria-hidden="true"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-forest/10 pt-5">
                        <ul className="balanced-pills gap-2" role="list">
                          {project.tags.map((tag) => (
                            <li
                              key={tag}
                              className="rounded-md bg-paper px-2.5 py-1 text-xs font-medium text-forest/70 border border-forest/10"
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
                          className="inline-flex items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-paper transition-colors hover:bg-forest-light min-h-[44px] shrink-0"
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
          className="border-y border-forest/10 bg-sand-light/55 py-14 sm:py-16"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-forest/60">
                Experiments &amp; Archive
              </p>
              <h2 className="mt-2 font-serif text-2xl font-semibold tracking-tight text-forest sm:text-3xl">
                Focused Prototypes &amp; Sandbox Utilities
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-forest/75">
                Compact builds created to explore new interaction patterns, rapid prototyping, and
                everyday ideas.
              </p>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {experimentProjects.map((item) => (
                <article
                  key={item.id}
                  className="card-lift flex flex-col justify-between rounded-2xl border border-forest/12 bg-white p-6 shadow-editorial hover:border-forest/25"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-sand-light px-2.5 py-1 text-xs font-semibold text-forest/80 border border-forest/10">
                        <Sparkles className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                        {item.status}
                      </span>
                      <span className="text-xs font-medium text-forest/55">{item.category}</span>
                    </div>

                    <h3 className="mt-4 font-serif text-xl font-semibold text-forest">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-terracotta">
                      {item.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-forest/80">{item.summary}</p>

                    <div className="mt-4">
                      <ProjectVisual visual={item.visual} title={item.title} />
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-forest/10 pt-4">
                    <span className="text-xs font-medium text-forest/60 truncate">
                      {item.domainLabel}
                    </span>
                    <a
                      href={item.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.accessibleCta}
                      className="inline-flex items-center gap-1.5 rounded-full border border-forest/20 bg-paper px-4 py-2 text-xs font-semibold text-forest transition-colors hover:bg-forest hover:text-paper min-h-[40px] shrink-0"
                    >
                      <span>{item.ctaLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              ))}

              {/* Subtle Pipeline Card signalling ongoing builds */}
              <div className="flex flex-col justify-between rounded-2xl border border-dashed border-forest/20 bg-paper/75 p-6">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-forest/70 border border-forest/10">
                    Ongoing Pipeline
                  </span>
                  <h3 className="mt-4 font-serif text-xl font-semibold text-forest">
                    More Projects in Progress
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-forest/75">
                    This portfolio is actively updated as new analytics tools, AI workflow
                    experiments, and practical digital utilities launch. Follow along on LinkedIn
                    for release notes and industry insights.
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-forest/10">
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest underline decoration-forest/30 underline-offset-4 transition-colors hover:decoration-forest min-h-[40px]"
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
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-terracotta">
              Operating Philosophy
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-forest sm:text-4xl">
              Eliminate · Simplify · Automate
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-forest/75 sm:text-base">
              The same discipline that guides enterprise digital transformation in regulated
              biopharma shapes every independent product listed above.
            </p>
          </div>

          <ol className="mt-10 grid gap-6 md:grid-cols-3">
            {PHILOSOPHY_PILLARS.map((pillar) => (
              <li
                key={pillar.step}
                className="rounded-2xl border border-forest/12 bg-white p-6 shadow-editorial"
              >
                <span className="font-mono text-xs font-semibold tracking-widest text-terracotta">
                  {pillar.step}
                </span>
                <h3 className="mt-3 font-serif text-2xl font-semibold text-forest">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-forest/78">{pillar.description}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Industry Background & Capabilities */}
        <section
          id="experience"
          className="border-t border-forest/10 bg-white/65 py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-terracotta">
                  Consulting &amp; Domain Depth
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-forest">
                  Bridging Business, Operations &amp; Modern AI
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-forest/78">
                  Partnering with local and global Life Sciences organizations to modernize
                  manufacturing systems, streamline regulated processes, and deliver pragmatic AI
                  and data solutions.
                </p>
                <div className="mt-6">
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-forest underline decoration-forest/35 underline-offset-4 hover:decoration-forest min-h-[40px]"
                  >
                    <span>View full experience on LinkedIn</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-8">
                <ul className="grid gap-4 sm:grid-cols-2" role="list">
                  {CAPABILITIES.map((cap) => (
                    <li
                      key={cap.title}
                      className="rounded-xl border border-forest/10 bg-paper p-5"
                    >
                      <h3 className="font-serif text-lg font-semibold text-forest">{cap.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-forest/75">{cap.detail}</p>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 rounded-xl border border-forest/10 bg-sand-light/65 p-5">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-forest/65">
                    Education &amp; Selected Certifications
                  </h3>
                  <ul className="balanced-pills mt-3 gap-2" role="list">
                    {CREDENTIALS.map((cred) => (
                      <li
                        key={cred}
                        className="rounded-full bg-white px-3 py-1.5 text-xs font-medium text-forest/85 border border-forest/10"
                      >
                        {cred}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Closing Contact Callout */}
        <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="rounded-3xl border border-forest/12 bg-forest px-6 py-10 text-paper sm:px-10 sm:py-12 lg:flex lg:items-center lg:justify-between lg:gap-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sand">
                Let&apos;s Connect
              </p>
              <h2 className="mt-2 font-serif text-2xl font-semibold tracking-tight text-paper sm:text-3xl">
                Open to Digital &amp; AI Advisory, Part-Time Consulting &amp; Industry Exchange
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-paper/80 sm:text-base">
                Interested in collaborating on Life Sciences digital transformation, pragmatic AI
                adoption, or data products? Reach out directly on LinkedIn or via email.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3 lg:mt-0 lg:shrink-0">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-paper px-6 py-3 text-sm font-semibold text-forest transition-colors hover:bg-sand min-h-[44px]"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>Message on LinkedIn</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-paper/30 px-5 py-3 text-sm font-semibold text-paper transition-colors hover:bg-paper/10 min-h-[44px]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{PROFILE.email}</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-forest/10 bg-paper py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 text-xs text-forest/65 sm:flex-row sm:px-8">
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
                  className="py-2 transition-colors hover:text-forest"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2 transition-colors hover:text-forest"
                >
                  Tell Me How (YouTube)
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="py-2 transition-colors hover:text-forest"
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
