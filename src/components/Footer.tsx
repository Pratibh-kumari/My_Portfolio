import { Github, Linkedin, Shield } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export function Footer() {
  const { profile } = portfolioData;

  return (
    <footer
      className="border-t py-8"
      style={{
        backgroundColor: 'var(--bg-surface-elevated)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-8 lg:px-12">
        <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
          &copy; {new Date().getFullYear()} {profile.name}
        </p>

        <div className="flex items-center gap-5">
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="transition-colors hover:opacity-80"
            style={{ color: 'var(--text-muted)' }}
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="transition-colors hover:opacity-80"
            style={{ color: 'var(--text-muted)' }}
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={profile.links.tryhackme}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="TryHackMe"
            className="transition-colors hover:opacity-80"
            style={{ color: 'var(--text-muted)' }}
          >
            <Shield className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
