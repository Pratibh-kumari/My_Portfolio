import { ExternalLink, Github, Globe, Linkedin, MessageSquareText, Shield, ShieldAlert } from 'lucide-react';
import type { ProfileInfo } from '../data/portfolio';

interface FooterProps {
  profile: ProfileInfo;
}

export function Footer({ profile }: FooterProps) {
  return (
    <footer className="bg-[#070a12] py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-slate-800/80 pb-8 sm:flex-row sm:items-center">
          <div>
            <div className="font-mono text-sm font-semibold tracking-wider text-slate-100 uppercase">
              {profile.name}
            </div>
            <p className="mt-1 text-sm text-slate-400">
              {profile.role} · {profile.location}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/80 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-slate-700 hover:text-emerald-300"
            >
              <Github className="h-4 w-4" />
              GitHub
              <ExternalLink className="h-3 w-3 text-slate-500" />
            </a>

            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/80 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-slate-700 hover:text-cyan-300"
            >
              <Linkedin className="h-4 w-4 text-cyan-400" />
              LinkedIn
              <ExternalLink className="h-3 w-3 text-slate-500" />
            </a>

            <a
              href={profile.links.tryhackme}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2 font-mono text-xs font-medium text-emerald-300 transition-colors hover:border-emerald-400/50 hover:bg-emerald-500/20"
            >
              <Shield className="h-4 w-4" />
              TryHackMe
              <ExternalLink className="h-3 w-3" />
            </a>

            <a
              href={profile.links.featuredPost}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/80 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-slate-700 hover:text-cyan-300"
            >
              <MessageSquareText className="h-4 w-4 text-cyan-400" />
              Featured Post
              <ExternalLink className="h-3 w-3 text-slate-500" />
            </a>

            <a
              href={profile.links.existingPortfolio}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/80 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-slate-700 hover:text-emerald-300"
            >
              <Globe className="h-4 w-4 text-emerald-400" />
              Previous Portfolio
              <ExternalLink className="h-3 w-3 text-slate-500" />
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-3 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p className="inline-flex items-center gap-2 font-mono">
            <ShieldAlert className="h-3.5 w-3.5 text-emerald-400" />
            OPSEC Notice: Direct contact is routed via LinkedIn to prevent automated scraping.
          </p>
          <p className="font-mono">
            &copy; {new Date().getFullYear()} {profile.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
