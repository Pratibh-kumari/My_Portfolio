import { useState } from 'react';
import { ArrowRight, ArrowUpRight, ChevronDown } from 'lucide-react';
import { portfolioData, type FeaturedProject } from '../data/portfolio';
import { CaseStudyModal } from './CaseStudyModal';

export function CaseStudies() {
  const { featuredProjects, moreProjects } = portfolioData;
  const [selected, setSelected] = useState<FeaturedProject | null>(null);
  const [showMore, setShowMore] = useState(false);

  return (
    <section id="projects" className="py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mb-10">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-100">
            Selected Projects
          </h2>
          <p className="mt-1.5 text-sm text-slate-400">
            Digital forensics, ML threat detection, and hardware security systems.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project) => (
            <article
              key={project.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-800/70 bg-[#161b24]/70 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-700 hover:bg-[#161b24]"
            >
              <div>
                <p className="text-xs font-medium text-teal-300/90">{project.tag}</p>
                <h3 className="mt-1.5 text-lg font-semibold text-slate-100">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {project.summary}
                </p>
              </div>

              <div className="mt-6">
                <p className="text-xs font-medium text-slate-300">{project.metric}</p>
                <div className="mt-3 flex items-center gap-4 border-t border-slate-800/70 pt-3.5 text-xs font-medium">
                  <button
                    type="button"
                    onClick={() => setSelected(project)}
                    className="text-teal-300 transition-colors hover:text-teal-200"
                  >
                    Case Study
                  </button>

                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-0.5 text-slate-400 transition-colors hover:text-slate-200"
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
                      className="inline-flex items-center gap-0.5 text-slate-400 transition-colors hover:text-slate-200"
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

        <div className="mt-8">
          <button
            type="button"
            onClick={() => setShowMore((prev) => !prev)}
            aria-expanded={showMore}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-400 transition-colors hover:text-teal-300"
          >
            <span>More projects ({moreProjects.length})</span>
            {showMore ? (
              <ChevronDown className="h-4 w-4 rotate-180 transition-transform" />
            ) : (
              <ArrowRight className="h-4 w-4 transition-transform" />
            )}
          </button>

          {showMore && (
            <ul className="mt-4 divide-y divide-slate-800/60 rounded-xl border border-slate-800/60 bg-[#161b24]/40 px-5">
              {moreProjects.map((item) => (
                <li
                  key={item.id}
                  className="flex flex-col justify-between gap-2 py-3.5 sm:flex-row sm:items-center"
                >
                  <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-3">
                    <span className="text-sm font-medium text-slate-200">{item.title}</span>
                    <span className="text-xs text-slate-400">{item.summary}</span>
                  </div>
                  {item.repoUrl && (
                    <a
                      href={item.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-teal-300 transition-colors hover:text-teal-200"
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
      </div>

      <CaseStudyModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
