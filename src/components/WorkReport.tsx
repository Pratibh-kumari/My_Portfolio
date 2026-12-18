import { ExternalLink, FileSpreadsheet, Printer } from 'lucide-react';
import type { ArchiveProject, CaseStudy } from '../data/portfolio';

interface WorkReportProps {
  caseStudies: CaseStudy[];
  archiveProjects: ArchiveProject[];
}

interface ReportRow {
  id: string;
  title: string;
  year: string;
  category: string;
  ownership: string;
  workDone: string;
  keyResult: string;
  techStack: string[];
  linkUrl?: string;
  deliverableNote?: string;
}

export function WorkReport({ caseStudies, archiveProjects }: WorkReportProps) {
  const rows: ReportRow[] = [
    ...caseStudies.map((cs) => ({
      id: cs.id,
      title: cs.title,
      year: cs.year ?? '2025–2026',
      category: cs.category,
      ownership: cs.ownership ?? cs.badge,
      workDone: `${cs.problem} ${cs.summary}`,
      keyResult: cs.metrics[0]
        ? `${cs.metrics[0].value} (${cs.metrics[0].label})`
        : cs.badge,
      techStack: cs.techStack,
      linkUrl: cs.repoUrl,
      deliverableNote: cs.reportNote ?? 'Case Study & Architecture Report',
    })),
    ...archiveProjects.map((ap) => ({
      id: ap.id,
      title: ap.title,
      year: ap.year ?? '2024–2026',
      category: ap.category,
      ownership: ap.ownership ?? 'Verified Project',
      workDone: ap.summary,
      keyResult: ap.highlight ?? ap.verifiedSource,
      techStack: ap.techStack,
      linkUrl: ap.repoUrl,
      deliverableNote: ap.verifiedSource,
    })),
  ];

  const handlePrint = () => {
    window.print();
  };

  return (
    <section
      id="work-report"
      className="print-report-section border-b border-slate-800/80 bg-[#090d16] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold tracking-widest text-emerald-400 uppercase">
              02B // Consolidated Engineering Ledger
            </p>
            <h2 className="mt-2 flex items-center gap-2.5 text-2xl font-bold tracking-tight text-slate-100 sm:text-3xl">
              <FileSpreadsheet className="h-6 w-6 text-cyan-400 no-print" />
              Unified Work Report
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-400">
              Complete single-view ledger of all {rows.length} verified case studies and archive
              projects, including ownership, technical scope, key metrics, and deliverables.
            </p>
          </div>

          <button
            type="button"
            onClick={handlePrint}
            className="no-print inline-flex w-fit items-center gap-2 rounded-lg border border-emerald-500/40 bg-emerald-500/15 px-4 py-2.5 font-mono text-xs font-semibold text-emerald-300 transition-colors hover:bg-emerald-500/25"
          >
            <Printer className="h-4 w-4" />
            Print / Save Report as PDF
          </button>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-800/90 bg-[#0f172a]/70">
          <table className="w-full min-w-[920px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-900/90 font-mono text-[11px] tracking-wider text-cyan-300 uppercase">
                <th className="px-4 py-3.5">Project &amp; Year</th>
                <th className="px-4 py-3.5">Ownership</th>
                <th className="px-4 py-3.5">Problem &amp; Work Done</th>
                <th className="px-4 py-3.5">Key Result / Metric</th>
                <th className="px-4 py-3.5">Tech Stack</th>
                <th className="px-4 py-3.5">Verified Link / Deliverable</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {rows.map((row) => (
                <tr
                  key={row.id}
                  className="align-top transition-colors hover:bg-slate-900/50"
                >
                  <td className="px-4 py-4">
                    <div className="font-semibold text-slate-100">{row.title}</div>
                    <div className="mt-1 font-mono text-[11px] text-slate-400">
                      {row.year} · {row.category}
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <span className="inline-block rounded border border-slate-700 bg-slate-900 px-2 py-0.5 font-mono text-[11px] text-emerald-300">
                      {row.ownership}
                    </span>
                  </td>
                  <td className="max-w-xs px-4 py-4 text-xs leading-relaxed text-slate-300">
                    {row.workDone}
                  </td>
                  <td className="px-4 py-4 font-mono text-xs font-medium text-emerald-400">
                    {row.keyResult}
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex max-w-[200px] flex-wrap gap-1">
                      {row.techStack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded bg-slate-900 px-1.5 py-0.5 font-mono text-[10px] text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                      {row.techStack.length > 4 && (
                        <span className="rounded bg-slate-900 px-1.5 py-0.5 font-mono text-[10px] text-slate-400">
                          +{row.techStack.length - 4}
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-4 font-mono text-xs">
                    {row.linkUrl ? (
                      <a
                        href={row.linkUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-cyan-300 hover:text-cyan-200 hover:underline"
                      >
                        GitHub Repo
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    ) : (
                      <span className="text-slate-400">{row.deliverableNote}</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
