import type { ProjectItem } from '../data/projects';

interface ProjectVisualProps {
  project: ProjectItem;
}

export function ProjectVisual({ project }: ProjectVisualProps) {
  const browserChrome = (
    <div className="flex items-center gap-1.5 pb-2 px-1" aria-hidden="true">
      <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
      <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
      <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
      <span className="ml-2 rounded bg-white/95 px-2 py-0.5 font-mono text-[11px] text-metal-steel border border-metal-hairline truncate">
        {project.domainLabel}
      </span>
    </div>
  );

  if (project.visual === 'screenshot' && project.imageSrc) {
    return (
      <div className="border-b border-metal-hairline bg-metal-mist px-3 pt-3">
        {browserChrome}
        <div className="overflow-clip rounded-t-lg border border-b-0 border-metal-hairline aspect-[16/10] bg-white">
          <img
            src={project.imageSrc}
            alt={project.imageAlt || `${project.title} live application preview`}
            width={1120}
            height={700}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-top block transition-transform duration-300 group-hover:scale-[1.015]"
          />
        </div>
      </div>
    );
  }

  if (project.visual === 'tellmehow') {
    const shorts = [
      { label: 'Physics', headline: 'Why a raw egg refuses to stop', views: '30s', featured: false },
      { label: 'Biology', headline: 'Why one nostril shuts off', views: '1K+', featured: true },
      { label: 'Everyday', headline: 'Why ketchup locks, then floods', views: '30s', featured: false },
    ];
    return (
      <div className="border-b border-metal-hairline bg-metal-mist px-3 pt-3">
        {browserChrome}
        <div
          className="overflow-clip rounded-t-lg border border-b-0 border-water-abyss aspect-[16/10] bg-gradient-to-br from-[#0B192C] via-[#102540] to-[#0E3A5C] p-4 flex flex-col justify-between text-white"
          aria-hidden="true"
        >
          <div className="flex items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-5 w-7 items-center justify-center rounded-md bg-sky-400 text-water-abyss">
                <svg viewBox="0 0 16 16" className="w-3 h-3 fill-current">
                  <polygon points="5,3.5 12.5,8 5,12.5" />
                </svg>
              </span>
              <span className="font-display font-bold tracking-tight">@TellMeHowLeh</span>
            </div>
            <span className="rounded-full bg-white/10 px-2.5 py-0.5 font-mono text-[10px] text-sky-200 border border-white/10">
              155+ Shorts · 11K+ Views
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2.5 my-2 flex-1">
            {shorts.map((item) => (
              <div
                key={item.headline}
                className={`rounded-lg p-2.5 flex flex-col justify-between border ${
                  item.featured
                    ? 'border-sky-400/45 bg-sky-500/15'
                    : 'border-white/15 bg-white/5'
                }`}
              >
                <span className="font-mono text-[10px] uppercase tracking-wider text-sky-300 font-semibold">
                  {item.label}
                </span>
                <p className="font-display text-xs font-bold leading-snug text-white my-1">
                  {item.headline}
                </p>
                <span className="font-mono text-[10px] text-slate-300 pt-1 border-t border-white/10">
                  ▶ {item.views}
                </span>
              </div>
            ))}
          </div>

          <div className="text-xs text-slate-300">
            Daily 30-second curiosity &amp; science explainers
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="border-b border-metal-hairline bg-metal-mist px-3 pt-3">
      {browserChrome}
      <div
        className="overflow-clip rounded-t-lg border border-b-0 border-metal-hairline aspect-[16/10] bg-gradient-to-br from-water-abyss to-water-ocean p-5 flex items-end"
        aria-hidden="true"
      >
        <span className="font-display text-lg font-bold text-white">{project.title}</span>
      </div>
    </div>
  );
}
