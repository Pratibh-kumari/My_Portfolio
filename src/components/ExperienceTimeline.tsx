import { Briefcase, Calendar, MapPin, ShieldAlert } from 'lucide-react';
import type { ExperienceItem } from '../data/portfolio';

interface ExperienceTimelineProps {
  experiences: ExperienceItem[];
  ctfActivity: { title: string; detail: string }[];
}

export function ExperienceTimeline({ experiences, ctfActivity }: ExperienceTimelineProps) {
  return (
    <section id="experience" className="border-b border-slate-800/80 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="font-mono text-xs font-semibold tracking-widest text-emerald-400 uppercase">
            03 // Operational History
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-100 sm:text-3xl">
            Experience &amp; Training
          </h2>
        </div>

        <div className="relative space-y-6 before:absolute before:top-2 before:bottom-2 before:left-4 before:w-px before:bg-slate-800 md:before:left-6">
          {experiences.map((item) => (
            <article key={item.id} className="relative pl-12 md:pl-16">
              <span
                aria-hidden="true"
                className="absolute top-6 left-2.5 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-emerald-400 bg-[#090d16] md:left-[18px]"
              />

              <div className="rounded-2xl border border-slate-800/90 bg-[#0f172a]/70 p-6 transition-colors hover:border-slate-700">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg font-bold text-slate-100">{item.role}</h3>
                      {item.status && (
                        <span className="rounded border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-300 uppercase">
                          {item.status}
                        </span>
                      )}
                    </div>
                    <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-emerald-400">
                      <span className="inline-flex items-center gap-1.5 font-medium">
                        <Briefcase className="h-3.5 w-3.5" />
                        {item.organization}
                        {item.affiliation ? ` (${item.affiliation})` : ''}
                      </span>
                      {item.location && (
                        <span className="inline-flex items-center gap-1 font-mono text-xs text-slate-400">
                          <MapPin className="h-3.5 w-3.5" />
                          {item.location}
                        </span>
                      )}
                    </div>
                  </div>

                  <span className="inline-flex w-fit items-center gap-1.5 rounded-md border border-slate-700 bg-slate-900 px-3 py-1 font-mono text-xs text-cyan-300">
                    <Calendar className="h-3.5 w-3.5" />
                    {item.period}
                  </span>
                </div>

                {item.highlights && item.highlights.length > 0 && (
                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-300">
                    {item.highlights.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>

        {ctfActivity && ctfActivity.length > 0 && (
          <div className="mt-10 rounded-2xl border border-emerald-500/25 bg-emerald-500/5 p-6">
            <div className="mb-4 flex items-center gap-2.5">
              <ShieldAlert className="h-5 w-5 text-emerald-400" />
              <h3 className="font-mono text-sm font-semibold tracking-wider text-emerald-300 uppercase">
                CTFs &amp; TryHackMe Hands-On Labs
              </h3>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {ctfActivity.map((entry) => (
                <div
                  key={entry.title}
                  className="rounded-xl border border-slate-800/90 bg-[#0f172a]/80 p-4"
                >
                  <div className="text-sm font-semibold text-slate-100">{entry.title}</div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">{entry.detail}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
