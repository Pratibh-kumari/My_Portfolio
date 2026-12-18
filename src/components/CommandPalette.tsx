import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, FileText, FolderKanban, Search, X } from 'lucide-react';
import { portfolioData, type FeaturedProject } from '../data/portfolio';
import type { PageRoute } from '../types/nav';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (page: PageRoute) => void;
  onSelectProject: (project: FeaturedProject) => void;
}

export function CommandPalette({
  open,
  onClose,
  onNavigate,
  onSelectProject,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (open) onClose();
      } else if (e.key === 'Escape' && open) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) setQuery('');
  }, [open]);

  const pages: { id: PageRoute; label: string; hint: string }[] = [
    { id: 'home', label: 'Home', hint: 'Overview & highlights' },
    { id: 'about', label: 'About & Experience', hint: 'Background, skills & milestones' },
    { id: 'projects', label: 'Projects', hint: 'Case studies & archive' },
    { id: 'vault', label: 'Vault', hint: 'IEEE reports & decks' },
    { id: 'contact', label: 'Contact', hint: 'LinkedIn, GitHub & TryHackMe' },
  ];

  const q = query.trim().toLowerCase();

  const filteredPages = useMemo(
    () => pages.filter((p) => !q || p.label.toLowerCase().includes(q) || p.hint.toLowerCase().includes(q)),
    [q],
  );

  const filteredProjects = useMemo(
    () =>
      portfolioData.featuredProjects.filter(
        (p) =>
          !q ||
          p.title.toLowerCase().includes(q) ||
          p.tag.toLowerCase().includes(q) ||
          p.summary.toLowerCase().includes(q),
      ),
    [q],
  );

  const filteredReports = useMemo(
    () =>
      portfolioData.reports.filter(
        (r) => !q || r.title.toLowerCase().includes(q) || r.ext.toLowerCase().includes(q),
      ),
    [q],
  );

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 p-4 pt-20 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Quick Navigation Palette"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border shadow-2xl"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="flex items-center gap-3 border-b px-4 py-3"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <Search className="h-4 w-4 shrink-0" style={{ color: 'var(--text-muted)' }} />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to page, project, or report..."
            className="w-full bg-transparent text-sm outline-none"
            style={{ color: 'var(--text-heading)' }}
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="rounded p-1"
            style={{ color: 'var(--text-muted)' }}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-3 space-y-4">
          {filteredPages.length > 0 && (
            <div>
              <p
                className="font-mono-tech px-2 pb-1.5 text-[11px] uppercase tracking-wider"
                style={{ color: 'var(--text-muted)' }}
              >
                Pages
              </p>
              <div className="space-y-1">
                {filteredPages.map((page) => (
                  <button
                    key={page.id}
                    type="button"
                    onClick={() => {
                      onNavigate(page.id);
                      onClose();
                    }}
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-black/10"
                    style={{ color: 'var(--text-heading)' }}
                  >
                    <span>{page.label}</span>
                    <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                      {page.hint}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {filteredProjects.length > 0 && (
            <div>
              <p
                className="font-mono-tech px-2 pb-1.5 text-[11px] uppercase tracking-wider"
                style={{ color: 'var(--text-muted)' }}
              >
                Projects
              </p>
              <div className="space-y-1">
                {filteredProjects.map((project) => (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => {
                      onNavigate('projects');
                      onSelectProject(project);
                      onClose();
                    }}
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-black/10"
                    style={{ color: 'var(--text-heading)' }}
                  >
                    <span className="inline-flex items-center gap-2">
                      <FolderKanban className="h-3.5 w-3.5 highlight" />
                      {project.title}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs" style={{ color: 'var(--text-muted)' }}>
                      {project.metric}
                      <ArrowRight className="h-3 w-3" />
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {filteredReports.length > 0 && (
            <div>
              <p
                className="font-mono-tech px-2 pb-1.5 text-[11px] uppercase tracking-wider"
                style={{ color: 'var(--text-muted)' }}
              >
                Vault Reports
              </p>
              <div className="space-y-1">
                {filteredReports.map((report) => (
                  <a
                    key={report.id}
                    href={report.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={onClose}
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-black/10"
                    style={{ color: 'var(--text-heading)' }}
                  >
                    <span className="inline-flex items-center gap-2">
                      <FileText className="h-3.5 w-3.5 highlight" />
                      {report.title}
                    </span>
                    <span className="font-mono-tech text-[11px]" style={{ color: 'var(--text-muted)' }}>
                      {report.ext}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
