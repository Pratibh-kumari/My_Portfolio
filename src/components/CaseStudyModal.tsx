import { useEffect, useState } from 'react';
import { ArrowUpRight, Maximize2, X } from 'lucide-react';
import type { FeaturedProject } from '../data/portfolio';

interface CaseStudyModalProps {
  project: FeaturedProject | null;
  onClose: () => void;
}

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightboxSrc) setLightboxSrc(null);
        else onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, lightboxSrc, onClose]);

  useEffect(() => {
    setLightboxSrc(null);
  }, [project]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-800 bg-[#111622] p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="float-right rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-slate-100"
        >
          <X className="h-5 w-5" />
        </button>

        <p className="text-xs font-medium text-teal-300">{project.tag}</p>
        <h3 id="modal-project-title" className="mt-1.5 text-2xl font-bold text-slate-100">
          {project.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-300">{project.summary}</p>

        <div className="mt-5 inline-block rounded-md bg-[#161b24] px-3 py-1 text-xs font-medium text-teal-300">
          {project.metric}
        </div>

        <ul className="mt-6 space-y-2.5 text-sm leading-relaxed text-slate-300">
          {project.bullets.map((bullet) => (
            <li key={bullet} className="flex items-start gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-400" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>

        {project.charts && project.charts.length > 0 && (
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {project.charts.map((chart) => (
              <button
                key={chart.src}
                type="button"
                onClick={() => setLightboxSrc(chart.src)}
                className="group overflow-hidden rounded-xl border border-slate-800 bg-[#0b0f17] text-left transition-colors hover:border-teal-500/40"
              >
                <img
                  src={chart.src}
                  alt={chart.alt}
                  loading="lazy"
                  className="h-40 w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <div className="flex items-center justify-between px-3 py-2 text-xs text-slate-400">
                  <span className="truncate">{chart.caption}</span>
                  <Maximize2 className="h-3.5 w-3.5 shrink-0 text-slate-500 group-hover:text-teal-300" />
                </div>
              </button>
            ))}
          </div>
        )}

        {(project.repoUrl || project.reportUrl) && (
          <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-slate-800/80 pt-5 text-sm font-medium">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-teal-300 transition-colors hover:text-teal-200"
              >
                View Repository
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
            {project.reportUrl && (
              <a
                href={project.reportUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-slate-200 transition-colors hover:text-teal-300"
              >
                Open {project.reportLabel ?? 'Report'}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </div>
        )}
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
            className="absolute top-4 right-4 rounded-lg bg-slate-900 p-2 text-slate-200 hover:bg-slate-800"
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={lightboxSrc}
            alt="Enlarged chart"
            className="max-h-[90vh] max-w-[94vw] rounded-lg border border-slate-800 object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}
