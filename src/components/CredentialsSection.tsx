import { Award, BadgeCheck, GraduationCap } from 'lucide-react';
import type {
  AchievementItem,
  CertificationItem,
  EducationItem,
} from '../data/portfolio';

interface CredentialsSectionProps {
  education: EducationItem[];
  achievements: AchievementItem[];
  certifications: CertificationItem[];
}

export function CredentialsSection({
  education,
  achievements,
  certifications,
}: CredentialsSectionProps) {
  return (
    <section id="credentials" className="border-b border-slate-800/80 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="font-mono text-xs font-semibold tracking-widest text-emerald-400 uppercase">
            05 // Academic &amp; Verified Credentials
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-100 sm:text-3xl">
            Education, Achievements &amp; Certifications
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Education */}
          <div className="rounded-2xl border border-slate-800/90 bg-[#0f172a]/70 p-6">
            <div className="mb-5 flex items-center gap-2.5 border-b border-slate-800 pb-3">
              <GraduationCap className="h-5 w-5 text-cyan-400" />
              <h3 className="text-lg font-bold text-slate-100">Education</h3>
            </div>
            <div className="space-y-5">
              {education.map((edu) => (
                <div key={`${edu.institution}-${edu.degree}`} className="space-y-1">
                  <div className="font-mono text-xs text-cyan-300">{edu.period}</div>
                  <h4 className="text-sm font-semibold text-slate-100">{edu.degree}</h4>
                  <p className="text-xs text-slate-300">{edu.institution}</p>
                  {edu.score && (
                    <p className="font-mono text-xs text-emerald-400">{edu.score}</p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div className="rounded-2xl border border-slate-800/90 bg-[#0f172a]/70 p-6">
            <div className="mb-5 flex items-center gap-2.5 border-b border-slate-800 pb-3">
              <Award className="h-5 w-5 text-emerald-400" />
              <h3 className="text-lg font-bold text-slate-100">Achievements</h3>
            </div>
            <ul className="space-y-4">
              {achievements.map((ach) => (
                <li key={ach.title} className="space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-slate-100">{ach.title}</span>
                    {ach.year && (
                      <span className="font-mono text-[11px] text-emerald-400">{ach.year}</span>
                    )}
                  </div>
                  <p className="text-xs leading-relaxed text-slate-400">{ach.context}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Certifications */}
          <div className="rounded-2xl border border-slate-800/90 bg-[#0f172a]/70 p-6">
            <div className="mb-5 flex items-center gap-2.5 border-b border-slate-800 pb-3">
              <BadgeCheck className="h-5 w-5 text-cyan-400" />
              <h3 className="text-lg font-bold text-slate-100">Certifications</h3>
            </div>
            <ul className="space-y-3.5">
              {certifications.map((cert) => (
                <li
                  key={cert.title}
                  className="rounded-lg border border-slate-800/80 bg-slate-900/60 p-3"
                >
                  <div className="text-sm font-medium text-slate-100">{cert.title}</div>
                  <div className="mt-1 font-mono text-[11px] text-cyan-300">
                    {cert.issuer}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
