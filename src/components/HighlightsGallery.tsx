import { useEffect, useState } from 'react';
import { Award, Maximize2, X } from 'lucide-react';
import { portfolioData, type MilestoneItem } from '../data/portfolio';

export function HighlightsGallery() {
  const { milestones } = portfolioData;
  const [selected, setSelected] = useState<MilestoneItem | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selected]);

  return (
    <section className="mt-14 border-t pt-14" style={{ borderColor: 'var(--border-subtle)' }}>
      <div className="text-center">
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
          Highlights &amp; <span className="highlight">Milestones</span>
        </h2>
        <div
          aria-hidden="true"
          className="mx-auto mt-3 h-1 w-12 rounded-full"
          style={{ backgroundColor: 'var(--accent)' }}
        />
        <p className="mt-3 text-sm" style={{ color: 'var(--text-muted)' }}>
          Click any photo to view full-screen.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {milestones.map((item) => (
          <button
            key={item.title}
            type="button"
            onClick={() => setSelected(item)}
            className="surface-card group flex flex-col overflow-hidden rounded-2xl text-left"
          >
            <div
              className="relative aspect-[16/10] w-full overflow-hidden border-b"
              style={{
                backgroundColor: 'var(--bg-surface-subtle)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              {item.image ? (
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center p-4 text-center">
                  <Award className="mb-2 h-6 w-6 highlight" />
                  <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider highlight">
                    {item.badge}
                  </span>
                </div>
              )}

              <span
                aria-hidden="true"
                className="absolute right-2.5 bottom-2.5 rounded-md bg-black/60 p-1.5 text-white opacity-0 transition-opacity group-hover:opacity-100"
              >
                <Maximize2 className="h-3.5 w-3.5" />
              </span>
            </div>

            <div className="p-4">
              <p
                className="text-xs font-medium leading-snug sm:text-[13px]"
                style={{ color: 'var(--text-heading)' }}
              >
                {item.title}
              </p>
            </div>
          </button>
        ))}
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={() => setSelected(null)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-2xl border shadow-2xl"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close highlight preview"
              className="absolute top-3 right-3 z-10 rounded-lg bg-black/70 p-2 text-white transition-colors hover:bg-black"
            >
              <X className="h-5 w-5" />
            </button>

            {selected.image ? (
              <img
                src={selected.image}
                alt={selected.title}
                className="max-h-[70vh] w-full bg-black object-contain"
              />
            ) : (
              <div
                className="flex h-64 flex-col items-center justify-center p-8 text-center"
                style={{ backgroundColor: 'var(--bg-surface-subtle)' }}
              >
                <Award className="mb-3 h-10 w-10 highlight" />
                <span className="font-mono-tech text-sm font-semibold uppercase tracking-widest highlight">
                  {selected.badge}
                </span>
              </div>
            )}

            <div className="p-6">
              <h3 className="text-lg font-bold" style={{ color: 'var(--text-heading)' }}>
                {selected.title}
              </h3>
              <p className="mt-1.5 text-sm" style={{ color: 'var(--text-muted)' }}>
                {selected.detail}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
