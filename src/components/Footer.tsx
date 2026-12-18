import { Github, Linkedin, Shield } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export function Footer() {
  const { profile } = portfolioData;

  return (
    <footer className="border-t border-slate-800/60 py-10">
      <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-4 px-6 sm:flex-row sm:items-center">
        <p className="text-xs text-slate-500">
          &copy; {new Date().getFullYear()} {profile.name}
        </p>

        <div className="flex items-center gap-5">
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-slate-400 transition-colors hover:text-teal-300"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-slate-400 transition-colors hover:text-teal-300"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={profile.links.tryhackme}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="TryHackMe"
            className="text-slate-400 transition-colors hover:text-teal-300"
          >
            <Shield className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
