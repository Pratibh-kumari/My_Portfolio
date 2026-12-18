import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { portfolioData, type ReportItem } from '../data/portfolio';

function getBadgeStyle(ext: ReportItem['ext']) {
  switch (ext) {
    case 'PDF':
      return {
        backgroundColor: 'var(--badge-pdf-bg)',
        color: 'var(--badge-pdf-text)',
        borderColor: 'var(--badge-pdf-border)',
      };
    case 'PPTX':
      return {
        backgroundColor: 'var(--badge-pptx-bg)',
        color: 'var(--badge-pptx-text)',
        borderColor: 'var(--badge-pptx-border)',
      };
    case 'DOCX':
      return {
        backgroundColor: 'var(--badge-docx-bg)',
        color: 'var(--badge-docx-text)',
        borderColor: 'var(--badge-docx-border)',
      };
  }
}

export function VaultView() {
  const mainReports = portfolioData.reports.filter((r) => !r.isNotebook);
  const notebooks = portfolioData.reports.filter((r) => r.isNotebook);
  const [showNotebooks, setShowNotebooks] = useState(false);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-8 sm:py-14 lg:px-12">
      <p className="font-mono-tech highlight mb-2 text-xs uppercase tracking-widest">
        04 / Technical Vault
      </p>
      <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
        Reports &amp; Publications
      </h1>
      <p className="mt-2 max-w-2xl text-sm" style={{ color: 'var(--text-muted)' }}>
        Verified IEEE technical reports, internship documentation, and hackathon feasibility decks.
      </p>

      <div className="mt-8 space-y-3">
        {mainReports.map((report) => (
          <div
            key={report.id}
            className="surface-card flex flex-col justify-between gap-3 rounded-xl px-5 py-4 sm:flex-row sm:items-center"
          >
            <div className="flex flex-wrap items-center gap-3">
              <span
                className="font-mono-tech rounded border px-2 py-0.5 text-[11px] font-semibold"
                style={getBadgeStyle(report.ext)}
              >
                {report.ext}
              </span>
              <div>
                <div className="text-sm font-semibold" style={{ color: 'var(--text-heading)' }}>
                  {report.title}
                </div>
                <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
                  {report.type}
                </div>
              </div>
            </div>

            <a
              href={report.href}
              target="_blank"
              rel="noopener noreferrer"
              className="highlight inline-flex shrink-0 items-center gap-1 text-xs font-semibold hover:underline"
            >
              Open / Download
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        ))}
      </div>

      {notebooks.length > 0 && (
        <div className="mt-6">
          <button
            type="button"
            onClick={() => setShowNotebooks((prev) => !prev)}
            aria-expanded={showNotebooks}
            className="text-xs font-medium hover:underline"
            style={{ color: 'var(--text-muted)' }}
          >
            {showNotebooks ? 'Hide notebook exports' : 'Notebook exports (2) →'}
          </button>

          {showNotebooks && (
            <div className="mt-3 space-y-2.5">
              {notebooks.map((nb) => (
                <div
                  key={nb.id}
                  className="surface-card flex flex-col justify-between gap-2 rounded-xl px-5 py-3.5 sm:flex-row sm:items-center"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="font-mono-tech rounded border px-2 py-0.5 text-[11px] font-semibold"
                      style={getBadgeStyle(nb.ext)}
                    >
                      {nb.ext}
                    </span>
                    <div>
                      <div className="text-xs font-semibold" style={{ color: 'var(--text-heading)' }}>
                        {nb.title}
                      </div>
                      <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                        {nb.type}
                      </div>
                    </div>
                  </div>
                  <a
                    href={nb.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="highlight inline-flex shrink-0 items-center gap-1 text-xs font-medium hover:underline"
                  >
                    Open
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
