import { portfolioData } from '../data/portfolio';

export function ExperienceTimeline() {
  const { experience, ctfStrip } = portfolioData;

  return (
    <section id="experience" className="border-t border-slate-800/60 py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mb-10">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-100">
            Experience &amp; Training
          </h2>
        </div>

        <div className="relative space-y-8 border-l border-slate-800 pl-6">
          {experience.map((item) => (
            <article key={item.id} className="relative">
              <span
                aria-hidden="true"
                className="absolute top-1.5 -left-[29px] h-2.5 w-2.5 rounded-full border-2 border-teal-400 bg-[#0b0f17]"
              />
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="text-base font-semibold text-slate-100">
                  {item.organization}{' '}
                  <span className="font-normal text-slate-400">— {item.role}</span>
                </h3>
                <span className="text-xs text-slate-500">{item.period}</span>
              </div>
              <p className="mt-1.5 text-sm text-slate-400">{item.summary}</p>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-slate-800/60 pt-5 text-xs text-slate-400">
          {ctfStrip.map((item, idx) => (
            <span key={item} className="inline-flex items-center gap-5">
              <span className="text-slate-300">{item}</span>
              {idx < ctfStrip.length - 1 && (
                <span aria-hidden="true" className="text-slate-700">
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
