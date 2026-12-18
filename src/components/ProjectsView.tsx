import { useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, ChevronDown } from 'lucide-react';
import {
  portfolioData,
  type FeaturedProject,
  type ProjectCategory,
} from '../data/portfolio';

interface ProjectsViewProps {
  onSelectProject: (project: FeaturedProject) => void;
}

const CATEGORIES: Array<'All' | ProjectCategory> = [
  'All',
  'Security & DFIR',
  'AI / ML',
  'IoT & Hardware',
  'Web & Software',
];

export function ProjectsView({ onSelectProject }: ProjectsViewProps) {
  const { featuredProjects, moreProjects } = portfolioData;
  const [category, setCategory] = useState<'All' | ProjectCategory>('All');
  const [showMore, setShowMore] = useState(false);

  const filteredFeatured = useMemo(
    () =>
      category === 'All'
        ? featuredProjects
        : featuredProjects.filter((p) => p.category === category),
    [category, featuredProjects],
  );

  const filteredMore = useMemo(
    () =>
      category === 'All'
        ? moreProjects
        : moreProjects.filter((p) => p.category === category),
    [category, moreProjects],
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-8 sm:py-14 lg:px-12">
      <p className="font-mono-tech highlight mb-2 text-xs uppercase tracking-widest">
        03 / Engineering &amp; Research
      </p>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Projects</h1>
          <p className="mt-2 text-sm" style={{ color: 'var(--text-muted)' }}>
            DFIR toolkits, ML threat detection pipelines, and tamper-evident hardware systems.
          </p>
        </div>

        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(cat)}
                className="font-mono-tech rounded-lg border px-3 py-1.5 text-xs transition-colors"
                style={{
                  backgroundColor: active ? 'var(--accent-light)' : 'var(--bg-surface-subtle)',
                  borderColor: active ? 'var(--accent-border)' : 'var(--border-subtle)',
                  color: active ? 'var(--accent)' : 'var(--text-muted)',
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filteredFeatured.map((project) => (
          <article
            key={project.id}
            className="surface-card flex flex-col justify-between rounded-2xl p-6"
          >
            <div>
              <p className="font-mono-tech highlight text-xs">{project.tag}</p>
              <h2 className="mt-1.5 text-lg font-bold">{project.title}</h2>
              <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                {project.summary}
              </p>
            </div>

            <div className="mt-6">
              <p
                className="font-mono-tech text-xs font-semibold"
                style={{ color: 'var(--text-heading)' }}
              >
                {project.metric}
              </p>
              <div
                className="mt-3 flex items-center gap-4 border-t pt-3 text-xs font-medium"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="highlight hover:underline"
                >
                  Case Study
                </button>
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-0.5 hover:underline"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    Repo
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                )}
                {!project.repoUrl && project.reportUrl && (
                  <a
                    href={project.reportUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-0.5 hover:underline"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {project.reportLabel ?? 'Report'}
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      {filteredMore.length > 0 && (
        <div className="mt-10">
          <button
            type="button"
            onClick={() => setShowMore((prev) => !prev)}
            aria-expanded={showMore}
            className="inline-flex items-center gap-1.5 text-sm font-medium transition-colors"
            style={{ color: 'var(--text-muted)' }}
          >
            <span>More projects ({filteredMore.length})</span>
            {showMore ? (
              <ChevronDown className="h-4 w-4 rotate-180" />
            ) : (
              <ArrowRight className="h-4 w-4" />
            )}
          </button>

          {showMore && (
            <ul
              className="surface-card mt-4 divide-y rounded-xl px-5"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              {filteredMore.map((item) => (
                <li
                  key={item.id}
                  className="flex flex-col justify-between gap-2 py-3.5 sm:flex-row sm:items-center"
                >
                  <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-3">
                    <span className="text-sm font-semibold" style={{ color: 'var(--text-heading)' }}>
                      {item.title}
                    </span>
                    <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                      {item.summary}
                    </span>
                  </div>
                  {item.repoUrl && (
                    <a
                      href={item.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="highlight inline-flex shrink-0 items-center gap-1 text-xs font-medium hover:underline"
                    >
                      GitHub
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
