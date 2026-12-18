import { ArrowRight, ArrowUpRight, FileText, FolderKanban, UserCheck } from 'lucide-react';
import { portfolioData, type FeaturedProject } from '../data/portfolio';
import type { PageRoute } from '../types/nav';
import { HighlightsGallery } from './HighlightsGallery';

interface HomeViewProps {
  onNavigate: (page: PageRoute) => void;
  onSelectProject: (project: FeaturedProject) => void;
}

export function HomeView({ onNavigate, onSelectProject }: HomeViewProps) {
  const { profile, featuredProjects } = portfolioData;

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-8 sm:py-16 lg:px-12">
      {/* Hero */}
      <section className="py-6 sm:py-10">
        <p className="font-mono-tech highlight mb-3 text-xs uppercase tracking-widest">
          01 / Overview · Cybersecurity &amp; DFIR
        </p>
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
          {profile.name}
          <span className="highlight">.</span>
        </h1>
        <p className="mt-3 text-base font-medium sm:text-lg" style={{ color: 'var(--text-secondary)' }}>
          {profile.subtitle}
        </p>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed sm:text-base" style={{ color: 'var(--text-muted)' }}>
          {profile.intro}
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('projects')}
            className="btn-primary text-sm"
          >
            <FolderKanban className="h-4 w-4" />
            Explore Projects
          </button>
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="btn-secondary text-sm"
          >
            <UserCheck className="h-4 w-4" />
            About &amp; Experience
          </button>
          <button
            type="button"
            onClick={() => onNavigate('vault')}
            className="btn-secondary text-sm"
          >
            <FileText className="h-4 w-4" />
            Open Vault
          </button>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-5 text-xs font-medium">
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:opacity-80"
            style={{ color: 'var(--text-secondary)' }}
          >
            GitHub
            <ArrowUpRight className="h-3.5 w-3.5" style={{ color: 'var(--text-muted)' }} />
          </a>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:opacity-80"
            style={{ color: 'var(--text-secondary)' }}
          >
            LinkedIn
            <ArrowUpRight className="h-3.5 w-3.5" style={{ color: 'var(--text-muted)' }} />
          </a>
          <a
            href={profile.links.tryhackme}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:opacity-80"
            style={{ color: 'var(--accent)' }}
          >
            TryHackMe (Top 15%)
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Slim 4-item highlight strip */}
        <div
          className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t pt-6 text-xs sm:text-sm"
          style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}
        >
          {profile.highlights.map((item, idx) => (
            <span key={item} className="inline-flex items-center gap-6">
              <span style={{ color: 'var(--text-secondary)' }}>{item}</span>
              {idx < profile.highlights.length - 1 && (
                <span aria-hidden="true" className="hidden sm:inline">
                  ·
                </span>
              )}
            </span>
          ))}
        </div>
      </section>

      {/* Featured Projects Preview (3x2 Grid) */}
      <section className="mt-12 border-t pt-12" style={{ borderColor: 'var(--border-subtle)' }}>
        <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono-tech highlight text-xs uppercase tracking-widest">
              Selected Work
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
              Featured Projects
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('projects')}
            className="inline-flex items-center gap-1.5 text-sm font-medium highlight hover:underline"
          >
            All Projects &amp; Archive
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project) => (
            <article key={project.id} className="surface-card flex flex-col justify-between rounded-2xl p-6">
              <div>
                <p className="font-mono-tech highlight text-xs">{project.tag}</p>
                <h3 className="mt-1.5 text-lg font-bold">{project.title}</h3>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                  {project.summary}
                </p>
              </div>

              <div className="mt-6">
                <p className="font-mono-tech text-xs font-semibold" style={{ color: 'var(--text-heading)' }}>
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
      </section>

      <HighlightsGallery />
    </div>
  );
}
