import { useMemo, useState } from 'react';
import { ExternalLink, Filter } from 'lucide-react';
import type { ArchiveCategory, ArchiveProject } from '../data/portfolio';

interface ProjectArchiveProps {
  projects: ArchiveProject[];
}

const CATEGORIES: ArchiveCategory[] = [
  'All',
  'Security & DFIR',
  'AI / ML',
  'IoT & Hardware',
  'Web & Software',
];

export function ProjectArchive({ projects }: ProjectArchiveProps) {
  const [activeCategory, setActiveCategory] = useState<ArchiveCategory>('All');

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return projects;
    return projects.filter((project) => project.category === activeCategory);
  }, [projects, activeCategory]);

  return (
    <section id="archive" className="border-b border-slate-800/80 bg-[#0b101b] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold tracking-widest text-cyan-400 uppercase">
              02 // Engineering &amp; Research Index
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-100 sm:text-3xl">
              Project Archive
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-2"
          >
            <span className="mr-1 inline-flex items-center gap-1.5 font-mono text-xs text-slate-400">
              <Filter className="h-3.5 w-3.5" />
            </span>
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
                    isActive
                      ? 'border border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
                      : 'border border-slate-800 bg-slate-900/70 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="flex flex-col justify-between rounded-xl border border-slate-800/90 bg-[#0f172a]/60 p-5 transition-colors hover:border-slate-700"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                  <span className="rounded border border-slate-700 bg-slate-900 px-2 py-0.5 text-cyan-300">
                    {project.category}
                  </span>
                  {project.highlight && (
                    <span className="rounded border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-emerald-300">
                      {project.highlight}
                    </span>
                  )}
                </div>

                <h3 className="mt-3 text-lg font-semibold text-slate-100">{project.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {project.summary}
                </p>
              </div>

              <div className="mt-5 border-t border-slate-800/80 pt-3.5">
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded bg-slate-900 px-2 py-0.5 font-mono text-[11px] text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {project.repoUrl && (
                  <div className="mt-3 flex justify-end">
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs font-medium text-emerald-400 transition-colors hover:text-emerald-300"
                    >
                      Source / Repo
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
