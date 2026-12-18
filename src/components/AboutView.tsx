import { ArrowRight, BadgeCheck, Briefcase, Cpu, FileText, GraduationCap } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { HighlightsGallery } from './HighlightsGallery';
import type { PageRoute } from '../types/nav';

interface AboutViewProps {
  onNavigate?: (page: PageRoute) => void;
}

export function AboutView({ onNavigate }: AboutViewProps) {
  const {
    profile,
    education,
    experience,
    ctfStrip,
    skillGroups,
    certifications,
  } = portfolioData;

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-8 sm:py-14 lg:px-12">
      {/* 01 / Background — About & Experience */}
      <section className="py-4 sm:py-6">
        <p className="font-mono-tech highlight mb-2 text-xs uppercase tracking-widest">
          01 / Background
        </p>
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
          {profile.name}
          <span className="highlight">.</span>
        </h1>
        <p className="font-mono-tech mt-2 text-xs sm:text-sm" style={{ color: 'var(--text-muted)' }}>
          DFIR &rarr; ML Threat Detection &rarr; Tamper-Evident Hardware
        </p>

        <p
          className="mt-6 max-w-4xl text-sm leading-relaxed sm:text-base"
          style={{ color: 'var(--text-secondary)' }}
        >
          {profile.aboutNarrative}
        </p>

        {onNavigate && (
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="btn-primary text-sm"
            >
              Explore Projects
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('vault')}
              className="btn-secondary text-sm"
            >
              <FileText className="h-4 w-4" />
              Reports &amp; Vault
            </button>
          </div>
        )}

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="surface-card rounded-xl p-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider highlight">
              <GraduationCap className="h-4 w-4" />
              B.Tech CSE
            </div>
            <p className="mt-2 text-sm font-semibold" style={{ color: 'var(--text-heading)' }}>
              {education[0].degree}
            </p>
            <p className="mt-1 text-xs" style={{ color: 'var(--text-muted)' }}>
              {education[0].institution}
            </p>
            <p className="font-mono-tech mt-1 text-xs highlight">{education[0].period}</p>
          </div>

          <div className="surface-card rounded-xl p-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider highlight">
              <GraduationCap className="h-4 w-4" />
              Diploma
            </div>
            <p className="mt-2 text-sm font-semibold" style={{ color: 'var(--text-heading)' }}>
              {education[1].degree}
            </p>
            <p className="mt-1 text-xs" style={{ color: 'var(--text-muted)' }}>
              {education[1].institution}
            </p>
            <p className="font-mono-tech mt-1 text-xs highlight">{education[1].period}</p>
          </div>

          <div className="surface-card rounded-xl p-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider highlight">
              <GraduationCap className="h-4 w-4" />
              Schooling
            </div>
            <p className="mt-2 text-sm font-semibold" style={{ color: 'var(--text-heading)' }}>
              {education[2].degree}
            </p>
            <p className="mt-1 text-xs" style={{ color: 'var(--text-muted)' }}>
              {education[2].institution}
            </p>
            <p className="font-mono-tech mt-1 text-xs highlight">{education[2].period}</p>
          </div>

          <div className="surface-card rounded-xl p-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider highlight">
              <Cpu className="h-4 w-4" />
              Labs &amp; CTFs
            </div>
            <p className="mt-2 text-sm font-semibold" style={{ color: 'var(--text-heading)' }}>
              TryHackMe Top 15% (30 Rooms)
            </p>
            <p className="mt-1 text-xs" style={{ color: 'var(--text-muted)' }}>
              Hackverse CTF &bull; Trivarna 2.0 CTF
            </p>
          </div>
        </div>
      </section>

      {/* Experience & Training */}
      <section className="mt-14 border-t pt-12" style={{ borderColor: 'var(--border-subtle)' }}>
        <p className="font-mono-tech highlight text-xs uppercase tracking-widest">
          Experience &amp; Training
        </p>
        <h2 className="mt-1 text-2xl font-bold tracking-tight">Internships &amp; Programs</h2>

        <div
          className="relative mt-8 space-y-6 border-l pl-6"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          {experience.map((item) => (
            <article key={item.id} className="surface-card relative rounded-xl p-5 sm:p-6">
              <span
                aria-hidden="true"
                className="absolute top-6 -left-[31px] h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: 'var(--accent)' }}
              />
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                <div>
                  <h3 className="text-base font-bold sm:text-lg">
                    {item.role} — <span className="highlight">{item.organization}</span>
                  </h3>
                  <p className="mt-0.5 flex items-center gap-1.5 text-xs" style={{ color: 'var(--text-muted)' }}>
                    <Briefcase className="h-3.5 w-3.5" />
                    {item.location}
                  </p>
                </div>
                <span className="font-mono-tech text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>
                  {item.period}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {item.summary}
              </p>
            </article>
          ))}
        </div>

        <div
          className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t pt-5 text-xs"
          style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}
        >
          {ctfStrip.map((entry, idx) => (
            <span key={entry} className="inline-flex items-center gap-5">
              <span style={{ color: 'var(--text-secondary)' }}>{entry}</span>
              {idx < ctfStrip.length - 1 && <span aria-hidden="true">·</span>}
            </span>
          ))}
        </div>
      </section>

      {/* Technical Skills & Certifications */}
      <section className="mt-14 border-t pt-12" style={{ borderColor: 'var(--border-subtle)' }}>
        <p className="font-mono-tech highlight text-xs uppercase tracking-widest">
          Capabilities
        </p>
        <h2 className="mt-1 text-2xl font-bold tracking-tight">
          Technical Skills &amp; Certifications
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          {skillGroups.map((group) => (
            <div key={group.id} className="surface-card rounded-xl p-5">
              <h3 className="text-sm font-bold uppercase tracking-wider highlight">
                {group.title}
              </h3>
              <div className="mt-3.5 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="font-mono-tech rounded-md border px-2.5 py-1 text-xs"
                    style={{
                      backgroundColor: 'var(--bg-surface-subtle)',
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <h3 className="flex items-center gap-2 text-lg font-bold">
            <BadgeCheck className="h-5 w-5 highlight" />
            Verified Certifications
          </h3>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((cert) => (
              <div key={cert.title} className="surface-card rounded-xl p-4">
                <div className="text-sm font-semibold" style={{ color: 'var(--text-heading)' }}>
                  {cert.title}
                </div>
                <div className="font-mono-tech mt-1 text-xs" style={{ color: 'var(--text-muted)' }}>
                  {cert.issuer}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <HighlightsGallery />
    </div>
  );
}
