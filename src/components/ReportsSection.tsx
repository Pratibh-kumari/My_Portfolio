import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export function ReportsSection() {
  const mainReports = portfolioData.reports.filter((r) => !r.isNotebook);
  const notebooks = portfolioData.reports.filter((r) => r.isNotebook);
  const [showNotebooks, setShowNotebooks] = useState(false);

  return (
    <section id="reports" className="border-t border-slate-800/60 py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mb-8">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-100">
            Reports &amp; Publications
          </h2>
          <p className="mt-1.5 text-sm text-slate-400">
            Technical reports, IEEE papers, and feasibility decks.
          </p>
        </div>

        <ul className="divide-y divide-slate-800/70 border-y border-slate-800/70">
          {mainReports.map((report) => (
            <li
              key={report.id}
              className="flex flex-col justify-between gap-2 py-4 sm:flex-row sm:items-center"
            >
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-3">
                <span className="text-sm font-medium text-slate-100">{report.title}</span>
                <span className="text-xs text-slate-500">{report.type}</span>
              </div>
              <a
                href={report.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-teal-300 transition-colors hover:text-teal-200"
              >
                Open / Download
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </li>
          ))}
        </ul>

        {notebooks.length > 0 && (
          <div className="mt-4">
            <button
              type="button"
              onClick={() => setShowNotebooks((prev) => !prev)}
              aria-expanded={showNotebooks}
              className="text-xs font-medium text-slate-400 transition-colors hover:text-teal-300"
            >
              {showNotebooks ? 'Hide notebook exports' : 'Notebook exports (2) →'}
            </button>

            {showNotebooks && (
              <ul className="mt-3 divide-y divide-slate-800/60 rounded-xl border border-slate-800/60 bg-[#161b24]/40 px-4">
                {notebooks.map((nb) => (
                  <li
                    key={nb.id}
                    className="flex items-center justify-between gap-4 py-3"
                  >
                    <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-3">
                      <span className="text-xs font-medium text-slate-200">{nb.title}</span>
                      <span className="text-[11px] text-slate-500">{nb.type}</span>
                    </div>
                    <a
                      href={nb.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-teal-300 transition-colors hover:text-teal-200"
                    >
                      Open
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
