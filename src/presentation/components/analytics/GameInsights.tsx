import { Blocks, CircleDot } from "lucide-react";
import type { AnalyticsSummary } from "@/types/analytics";
import { StatusBadge } from "@/presentation/components/ui/Badge";

export function GameInsights({
  gameFrequency,
  statusFrequency,
}: Pick<AnalyticsSummary, "gameFrequency" | "statusFrequency">) {
  return (
    <section className="rounded-lg border border-soft bg-surface p-5 shadow-card">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-muted">
            Tendencias
          </p>
          <h3 className="mt-1 font-display text-lg font-semibold text-strong">
            Juegos y estados
          </h3>
        </div>
        <span className="grid h-10 w-10 place-items-center rounded-md bg-teal-50 text-teal-700 dark:bg-teal-500/15 dark:text-teal-200">
          <Blocks className="h-5 w-5" aria-hidden="true" />
        </span>
      </div>

      <div className="mt-5 grid gap-5 md:grid-cols-2">
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted">
            Por juego
          </p>
          <div className="space-y-3">
            {gameFrequency.length > 0 ? (
              gameFrequency.map((item) => (
                <div key={item.value} className="rounded-lg border border-soft bg-elevated p-3">
                  <div className="flex items-center justify-between gap-3 text-sm">
                    <span className="font-medium text-strong">{item.label}</span>
                    <span className="text-muted">{item.percentage}%</span>
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-ink-100 dark:bg-white/10">
                    <div
                      className="h-full rounded-full bg-teal-500"
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                </div>
              ))
            ) : (
              <p className="rounded-lg border border-dashed border-soft bg-elevated p-4 text-sm text-muted">
                Sin juegos para analizar.
              </p>
            )}
          </div>
        </div>

        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted">
            Por estado
          </p>
          <div className="space-y-3">
            {statusFrequency.length > 0 ? (
              statusFrequency.map((item) => (
                <div
                  key={item.value}
                  className="flex items-center justify-between gap-3 rounded-lg border border-soft bg-elevated p-3"
                >
                  <StatusBadge status={item.value} />
                  <span className="inline-flex items-center gap-1.5 text-sm text-muted">
                    <CircleDot className="h-3.5 w-3.5" aria-hidden="true" />
                    {item.count}
                  </span>
                </div>
              ))
            ) : (
              <p className="rounded-lg border border-dashed border-soft bg-elevated p-4 text-sm text-muted">
                Sin estados para analizar.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
