import { portfolioData } from '../data/portfolio';

export function AboutSection() {
  const { education, coreSkills } = portfolioData;

  return (
    <section id="about" className="border-t border-slate-800/60 py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-6">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
          <div>
            <h2 className="text-lg font-semibold text-slate-100">Education</h2>
            <div className="mt-5 space-y-5">
              {education.map((edu) => (
                <div key={edu.degree}>
                  <div className="text-sm font-medium text-slate-200">{edu.degree}</div>
                  <div className="mt-0.5 text-sm text-slate-400">{edu.institution}</div>
                  <div className="mt-0.5 text-xs text-slate-500">{edu.period}</div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-slate-100">Core Skills</h2>
            <div className="mt-5 flex flex-wrap gap-2">
              {coreSkills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-md bg-[#161b24] px-2.5 py-1 text-xs text-slate-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
