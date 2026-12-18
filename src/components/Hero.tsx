import { ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export function Hero() {
  const { profile } = portfolioData;

  return (
    <section id="top" className="animate-fade-in pt-20 pb-16 sm:pt-28 sm:pb-20">
      <div className="mx-auto max-w-5xl px-6">
        <h1 className="text-4xl font-bold tracking-tight text-slate-100 sm:text-5xl">
          {profile.name}
        </h1>

        <p className="mt-3 text-base font-medium text-teal-300/90 sm:text-lg">
          {profile.subtitle}
        </p>

        <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-400">
          {profile.intro}
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-5 text-sm font-medium">
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-slate-200 transition-colors hover:text-teal-300"
          >
            GitHub
            <ArrowUpRight className="h-3.5 w-3.5 text-slate-500" />
          </a>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-slate-200 transition-colors hover:text-teal-300"
          >
            LinkedIn
            <ArrowUpRight className="h-3.5 w-3.5 text-slate-500" />
          </a>
          <a
            href={profile.links.tryhackme}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-slate-200 transition-colors hover:text-teal-300"
          >
            TryHackMe (Top 15%)
            <ArrowUpRight className="h-3.5 w-3.5 text-slate-500" />
          </a>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-slate-800/70 pt-6 text-xs text-slate-400 sm:text-sm">
          {profile.highlights.map((item, idx) => (
            <span key={item} className="inline-flex items-center gap-6">
              <span className="text-slate-300">{item}</span>
              {idx < profile.highlights.length - 1 && (
                <span aria-hidden="true" className="hidden text-slate-700 sm:inline">
                  ·
                </span>
              )}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
