import { useState } from 'react';
import { ArrowUpRight, ExternalLink, FolderSearch } from 'lucide-react';
import type { CaseStudy } from '../data/portfolio';
import { CaseStudyModal } from './CaseStudyModal';

interface CaseStudiesProps {
  caseStudies: CaseStudy[];
}

export function CaseStudies({ caseStudies }: CaseStudiesProps) {
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null);

  return (
    <section id="case-studies" className="border-b border-slate-800/80 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold tracking-widest text-emerald-400 uppercase">
              01 // Featured Investigations &amp; Systems
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-100 sm:text-3xl">
              Featured Case Studies
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-400">
            Select any investigation to inspect the problem statement, architecture pipeline,
            evaluation metrics, IOC tags, and visual artifacts.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {caseStudies.map((study) => {
            const primaryMetric = study.metrics?.[0];
            return (
              <article
                key={study.id}
                className="group flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#0f172a]/70 p-6 transition-all hover:-translate-y-0.5 hover:border-emerald-500/40 hover:bg-[#0f172a]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                    <span className="rounded border border-cyan-500/30 bg-cyan-500/10 px-2 py-0.5 text-cyan-300">
                      {study.category}
                    </span>
                    <span className="text-emerald-300">{study.badge}</span>
                  </div>

                  <h3 className="mt-4 text-xl font-bold tracking-tight text-slate-100 group-hover:text-emerald-300 transition-colors">
                    {study.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-slate-400">{study.subtitle}</p>

                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-300">
                    {study.summary}
                  </p>

                  {primaryMetric && (
                    <div className="mt-4 inline-flex items-baseline gap-2 rounded-lg border border-emerald-500/25 bg-emerald-500/10 px-3 py-1.5">
                      <span className="font-mono text-sm font-bold text-emerald-400">
                        {primaryMetric.value}
                      </span>
                      <span className="font-mono text-[11px] text-emerald-200/80">
                        {primaryMetric.label}
                      </span>
                    </div>
                  )}

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {study.techStack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-slate-800 bg-slate-900/90 px-2 py-0.5 font-mono text-[11px] text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                    {study.techStack.length > 4 && (
                      <span className="rounded border border-slate-800 bg-slate-900/90 px-2 py-0.5 font-mono text-[11px] text-slate-400">
                        +{study.techStack.length - 4}
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-800/80 pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedStudy(study)}
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-emerald-400 transition-colors hover:text-emerald-300"
                  >
                    <FolderSearch className="h-3.5 w-3.5" />
                    Inspect Case Study
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>

                  {study.repoUrl ? (
                    <a
                      href={study.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${study.title} repository`}
                      className="inline-flex items-center gap-1 font-mono text-xs text-slate-400 transition-colors hover:text-cyan-300"
                    >
                      Repo
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  ) : (
                    study.reportNote && (
                      <span className="font-mono text-[11px] text-slate-500">
                        {study.reportNote}
                      </span>
                    )
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <CaseStudyModal study={selectedStudy} onClose={() => setSelectedStudy(null)} />
    </section>
  );
}
