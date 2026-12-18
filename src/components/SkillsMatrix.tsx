import { Cpu, Globe, Lock, Terminal } from 'lucide-react';
import type { SkillGroup } from '../data/portfolio';

interface SkillsMatrixProps {
  skillGroups: SkillGroup[];
}

function getGroupIcon(iconKey: SkillGroup['iconKey']) {
  switch (iconKey) {
    case 'shield':
      return Lock;
    case 'network':
      return Globe;
    case 'brain':
      return Cpu;
    case 'code':
    default:
      return Terminal;
  }
}

export function SkillsMatrix({ skillGroups }: SkillsMatrixProps) {
  return (
    <section id="skills" className="border-b border-slate-800/80 bg-[#0b101b] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="font-mono text-xs font-semibold tracking-widest text-cyan-400 uppercase">
            04 // Technical Capabilities
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-100 sm:text-3xl">
            Skills Matrix
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {skillGroups.map((group) => {
            const Icon = getGroupIcon(group.iconKey);
            return (
              <div
                key={group.id}
                className="rounded-2xl border border-slate-800/90 bg-[#0f172a]/70 p-6 transition-colors hover:border-cyan-500/30"
              >
                <div className="mb-4 flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-cyan-500/30 bg-cyan-500/10 text-cyan-300">
                    <Icon className="h-4 w-4" />
                  </span>
                  <h3 className="text-lg font-bold text-slate-100">{group.title}</h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-slate-800 bg-slate-900/90 px-3 py-1.5 font-mono text-xs text-slate-200 transition-colors hover:border-emerald-500/40 hover:text-emerald-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
