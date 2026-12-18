import { ArrowUpRight, Github, Globe, Linkedin, MessageSquareText, Shield } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export function ContactView() {
  const { links } = portfolioData.profile;

  const channels = [
    {
      title: 'LinkedIn',
      detail: 'Primary channel for DFIR, cybersecurity, and ML engineering inquiries.',
      href: links.linkedin,
      icon: Linkedin,
      label: 'Connect on LinkedIn',
    },
    {
      title: 'GitHub',
      detail: 'Source code for ForensiQ, Trishuli, Vault-SOS, Smart Gate, and ML tools.',
      href: links.github,
      icon: Github,
      label: 'github.com/Pratibh-kumari',
    },
    {
      title: 'TryHackMe',
      detail: 'Top 15% · 30 rooms completed across SOC, DFIR, and Red/Blue labs.',
      href: links.tryhackme,
      icon: Shield,
      label: 'tryhackme.com/p/ANUPAMSAH7072',
    },
    {
      title: 'Featured LinkedIn Post',
      detail: 'Recent update and project showcase shared on LinkedIn.',
      href: links.featuredPost,
      icon: MessageSquareText,
      label: 'View Featured Post',
    },
    {
      title: 'Previous Portfolio',
      detail: 'Earlier Vercel portfolio archive for reference.',
      href: links.existingPortfolio,
      icon: Globe,
      label: 'pratibhaportfolio-six.vercel.app',
    },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-8 sm:py-14 lg:px-12">
      <p className="font-mono-tech highlight mb-2 text-xs uppercase tracking-widest">
        05 / Connect
      </p>
      <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Contact &amp; Profiles</h1>
      <p className="mt-2 max-w-2xl text-sm" style={{ color: 'var(--text-muted)' }}>
        Direct contact is routed through LinkedIn to prevent automated scraping of personal
        phone numbers or email addresses.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
        {channels.map((ch) => {
          const Icon = ch.icon;
          return (
            <a
              key={ch.title}
              href={ch.href}
              target="_blank"
              rel="noopener noreferrer"
              className="surface-card flex flex-col justify-between rounded-xl p-5"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-sm font-bold" style={{ color: 'var(--text-heading)' }}>
                    <Icon className="h-4 w-4 highlight" />
                    {ch.title}
                  </span>
                  <ArrowUpRight className="h-4 w-4" style={{ color: 'var(--text-muted)' }} />
                </div>
                <p className="mt-2 text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                  {ch.detail}
                </p>
              </div>
              <p className="font-mono-tech highlight mt-4 text-xs">{ch.label}</p>
            </a>
          );
        })}
      </div>
    </div>
  );
}
