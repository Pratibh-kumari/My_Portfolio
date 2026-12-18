import type { MetricItem } from '../data/portfolio';

interface MetricsStripProps {
  metrics: MetricItem[];
}

export function MetricsStrip({ metrics }: MetricsStripProps) {
  return (
    <section aria-label="Key Metrics" className="border-b border-slate-800/80 bg-[#0c1220]">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-xl border border-slate-800/90 bg-[#0f172a]/70 p-4 transition-colors hover:border-emerald-500/30"
            >
              <div className="font-mono text-xl font-bold tracking-tight text-emerald-400 sm:text-2xl">
                {metric.value}
              </div>
              <div className="mt-1 text-sm font-semibold text-slate-100">{metric.label}</div>
              {metric.detail && (
                <div className="mt-0.5 font-mono text-xs text-slate-400">{metric.detail}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
