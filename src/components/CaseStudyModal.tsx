import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  FileText,
  Layers,
  Maximize2,
  Tag,
  X,
} from 'lucide-react';
import type { CaseStudy } from '../data/portfolio';

interface CaseStudyModalProps {
  study: CaseStudy | null;
  onClose: () => void;
}

export function CaseStudyModal({ study, onClose }: CaseStudyModalProps) {
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);

  useEffect(() => {
    if (!study) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (lightboxSrc) {
          setLightboxSrc(null);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [study, lightboxSrc, onClose]);

  useEffect(() => {
    setLightboxSrc(null);
  }, [study]);

  if (!study) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-slate-700/80 bg-[#0b111e] p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close case study details"
          className="sticky top-0 float-right ml-4 rounded-lg border border-slate-700 bg-slate-900/90 p-2 text-slate-400 transition-colors hover:border-slate-500 hover:text-slate-100"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
          <span className="rounded border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-0.5 text-cyan-300">
            {study.category}
          </span>
          <span className="rounded border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-emerald-300">
            {study.badge}
          </span>
        </div>

        <h3
          id="case-study-modal-title"
          className="mt-3 text-2xl font-bold tracking-tight text-slate-100 sm:text-3xl"
        >
          {study.title}
        </h3>
        <p className="mt-1 text-sm font-medium text-emerald-400">{study.subtitle}</p>
        <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">{study.summary}</p>

        {study.metrics && study.metrics.length > 0 && (
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {study.metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-xl border border-slate-800 bg-[#0f172a] p-3.5"
              >
                <div className="font-mono text-lg font-bold text-emerald-400">{m.value}</div>
                <div className="mt-0.5 text-xs text-slate-300">{m.label}</div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-6 space-y-6">
          <section className="rounded-xl border border-slate-800/90 bg-[#0f172a]/60 p-5">
            <h4 className="font-mono text-xs font-semibold tracking-wider text-cyan-300 uppercase">
              Problem Statement
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">{study.problem}</p>
          </section>

          {study.architecture && study.architecture.length > 0 && (
            <section className="rounded-xl border border-slate-800/90 bg-[#0f172a]/60 p-5">
              <h4 className="flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-cyan-300 uppercase">
                <Layers className="h-3.5 w-3.5" />
                Architecture &amp; Methodology
              </h4>
              <ol className="mt-3 space-y-2.5">
                {study.architecture.map((step, idx) => (
                  <li key={step} className="flex items-start gap-3 text-sm text-slate-300">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded bg-emerald-500/15 font-mono text-[11px] font-semibold text-emerald-300">
                      {idx + 1}
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {study.iocTags && study.iocTags.length > 0 && (
            <section>
              <h4 className="flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-slate-400 uppercase">
                <Tag className="h-3.5 w-3.5 text-emerald-400" />
                IOC &amp; Threat Telemetry Tags
              </h4>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {study.iocTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 font-mono text-xs text-emerald-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </section>
          )}

          <section>
            <h4 className="font-mono text-xs font-semibold tracking-wider text-slate-400 uppercase">
              Tech Stack
            </h4>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {study.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1 font-mono text-xs text-slate-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>

          {study.charts && study.charts.length > 0 && (
            <section>
              <h4 className="font-mono text-xs font-semibold tracking-wider text-slate-400 uppercase">
                Evaluation Charts &amp; Visuals (Click to Enlarge)
              </h4>
              <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {study.charts.map((chart) => (
                  <button
                    key={chart.src}
                    type="button"
                    onClick={() => setLightboxSrc(chart.src)}
                    className="group relative overflow-hidden rounded-xl border border-slate-800 bg-slate-950 text-left transition-colors hover:border-cyan-500/40"
                  >
                    <img
                      src={chart.src}
                      alt={chart.alt}
                      loading="lazy"
                      className="h-48 w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                    <div className="flex items-center justify-between border-t border-slate-800/80 bg-[#0f172a] px-3 py-2">
                      <span className="truncate font-mono text-xs text-slate-300">
                        {chart.caption ?? chart.alt}
                      </span>
                      <Maximize2 className="h-3.5 w-3.5 shrink-0 text-slate-400 group-hover:text-cyan-300" />
                    </div>
                  </button>
                ))}
              </div>
            </section>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-800 pt-5">
            {study.reportNote ? (
              <div className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/70 px-3.5 py-2 font-mono text-xs text-slate-300">
                <FileText className="h-4 w-4 text-cyan-400" />
                {study.reportNote}
              </div>
            ) : (
              <div className="inline-flex items-center gap-2 font-mono text-xs text-slate-400">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Verified Case Study
              </div>
            )}

            {study.repoUrl && (
              <a
                href={study.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950 transition-colors hover:bg-emerald-400"
              >
                View Repository
                <ExternalLink className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      </div>

      {lightboxSrc && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4"
          onClick={(e) => {
            e.stopPropagation();
            setLightboxSrc(null);
          }}
        >
          <button
            type="button"
            onClick={() => setLightboxSrc(null)}
            aria-label="Close enlarged chart"
            className="absolute top-4 right-4 rounded-lg border border-slate-700 bg-slate-900 p-2 text-slate-200 hover:bg-slate-800"
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={lightboxSrc}
            alt="Enlarged case study chart"
            className="max-h-[90vh] max-w-[95vw] rounded-lg border border-slate-700 object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}
