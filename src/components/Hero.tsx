import { ArrowDownRight, ExternalLink, FileSpreadsheet, Github, Linkedin, Terminal, Shield } from 'lucide-react';
import type { ProfileInfo } from '../data/portfolio';

interface HeroProps {
  profile: ProfileInfo;
}

export function Hero({ profile }: HeroProps) {
  return (
    <section
      id="top"
      className="soc-grid-bg relative overflow-hidden border-b border-slate-800/80 py-16 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-3xl"
      />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="mb-4 inline-flex items-center gap-2 rounded-md border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 font-mono text-xs font-medium tracking-widest text-cyan-300 uppercase">
              <Terminal className="h-3.5 w-3.5" />
              {profile.eyebrow ?? 'DFIR · THREAT INTELLIGENCE · ML FOR SECURITY'}
            </p>

            <h1 className="text-3xl font-bold tracking-tight text-slate-100 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
              {profile.headline ?? 'Investigating Threats. Engineering Resilient Systems.'}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {profile.subheadline ??
                'Pratibha Kumari — Cybersecurity Analyst Intern (DFIR) & B.Tech CSE (Cybersecurity) student at Rashtriya Raksha University, Gandhinagar.'}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#case-studies"
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-emerald-400"
              >
                View Case Studies
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <a
                href="#work-report"
                className="inline-flex items-center gap-2 rounded-lg border border-cyan-500/40 bg-cyan-500/10 px-4 py-2.5 text-sm font-semibold text-cyan-300 transition-colors hover:border-cyan-400/60 hover:bg-cyan-500/20"
              >
                <FileSpreadsheet className="h-4 w-4" />
                Work Report
              </a>

              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/80 px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-slate-600 hover:bg-slate-800"
              >
                <Github className="h-4 w-4 text-slate-400" />
                GitHub
                <ExternalLink className="h-3.5 w-3.5 text-slate-500" />
              </a>

              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/80 px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-slate-600 hover:bg-slate-800"
              >
                <Linkedin className="h-4 w-4 text-cyan-400" />
                LinkedIn
                <ExternalLink className="h-3.5 w-3.5 text-slate-500" />
              </a>

              <a
                href={profile.links.tryhackme}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 font-mono text-xs font-semibold text-emerald-300 transition-colors hover:border-emerald-400/50 hover:bg-emerald-500/20"
              >
                <Shield className="h-4 w-4" />
                TryHackMe (Top 15%)
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <aside className="lg:col-span-4">
            <div className="rounded-xl border border-slate-800 bg-[#0f172a]/90 p-5 shadow-2xl shadow-black/40">
              <div className="mb-4 flex items-center justify-between border-b border-slate-800 pb-3">
                <span className="font-mono text-xs font-semibold tracking-wider text-slate-300 uppercase">
                  analyst_profile.json
                </span>
                <span className="rounded bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-300">
                  ACTIVE
                </span>
              </div>
              <dl className="space-y-3 font-mono text-xs">
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-400">role</dt>
                  <dd className="text-right text-slate-200">{profile.role}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-400">institution</dt>
                  <dd className="text-right text-slate-200">Rashtriya Raksha University</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-400">location</dt>
                  <dd className="text-right text-slate-200">{profile.location}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-400">focus</dt>
                  <dd className="text-right text-cyan-300">DFIR · Threat Intel · ML</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-400">tryhackme</dt>
                  <dd className="text-right text-emerald-400">{profile.tryhackmeStats}</dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
