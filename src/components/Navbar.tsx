import { useState } from 'react';
import { Menu, ShieldCheck, X } from 'lucide-react';
import type { ProfileInfo } from '../data/portfolio';

interface NavbarProps {
  profile: ProfileInfo;
}

const NAV_LINKS = [
  { label: 'Case Studies', href: '#case-studies' },
  { label: 'Archive', href: '#archive' },
  { label: 'Work Report', href: '#work-report' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Credentials', href: '#credentials' },
] as const;

export function Navbar({ profile }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="no-print sticky top-0 z-40 border-b border-slate-800/80 bg-[#090d16]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="group flex items-center gap-2.5 text-slate-100 transition-colors hover:text-emerald-400"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-md border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
            <ShieldCheck className="h-4 w-4" />
          </span>
          <div className="flex flex-col">
            <span className="font-mono text-xs font-semibold tracking-wider text-slate-100 uppercase">
              {profile.name}
            </span>
            <span className="font-mono text-[10px] tracking-widest text-slate-400 uppercase">
              DFIR // SOC
            </span>
          </div>
        </a>

        <div className="hidden items-center gap-6 md:flex">
          <nav aria-label="Primary Navigation" className="flex items-center gap-5">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-300 transition-colors hover:text-emerald-400"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] font-medium tracking-wide text-emerald-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            AVAILABLE FOR DFIR / SECURITY ROLES
          </span>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="inline-flex items-center justify-center rounded-md border border-slate-800 bg-slate-900/70 p-2 text-slate-300 transition-colors hover:border-slate-700 hover:text-slate-100 md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-800/80 bg-[#090d16] px-4 py-4 md:hidden">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[10px] font-medium tracking-wide text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            AVAILABLE FOR DFIR / SECURITY ROLES
          </div>
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-3 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-slate-900 hover:text-emerald-400"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
