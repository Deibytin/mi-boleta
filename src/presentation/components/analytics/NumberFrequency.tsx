import { Hash } from "lucide-react";
import type { FrequencyItem } from "@/types/analytics";

export function NumberFrequency({ items }: { items: FrequencyItem[] }) {
  return (
    <section className="rounded-lg border border-soft bg-surface p-5 shadow-card">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-muted">
            Frecuencia
          </p>
          <h3 className="mt-1 font-display text-lg font-semibold text-strong">
            Numeros usados
          </h3>
        </div>
        <span className="grid h-10 w-10 place-items-center rounded-md bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-200">
          <Hash className="h-5 w-5" aria-hidden="true" />
        </span>
      </div>

      <div className="mt-5 space-y-3">
        {items.length > 0 ? (
          items.map((item) => (
            <div key={item.label} className="grid gap-1.5">
              <div className="flex items-center justify-between gap-3 text-sm">
                <span className="font-mono font-semibold text-strong">
                  #{item.label}
                </span>
                <span className="text-muted">
                  {item.count} usos - {item.percentage}%
                </span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-ink-100 dark:bg-white/10">
                <div
                  className="h-full rounded-full bg-brand-500"
                  style={{ width: `${item.percentage}%` }}
                />
              </div>
            </div>
          ))
        ) : (
          <div className="rounded-lg border border-dashed border-soft bg-elevated px-4 py-8 text-center text-sm text-muted">
            Agrega numeros a tus boletas para ver patrones.
          </div>
        )}
      </div>
    </section>
  );
}
