import type { ReactNode } from "react";
import { cn } from "@/presentation/lib/cn";

type PredictionCardProps = {
  label: string;
  value: ReactNode;
  detail?: ReactNode;
  icon?: ReactNode;
  tone?: "brand" | "gold" | "emerald" | "rose";
};

const toneClass: Record<NonNullable<PredictionCardProps["tone"]>, string> = {
  brand: "border-brand-300/70 bg-brand-50/80 text-brand-800 dark:border-brand-400/20 dark:bg-brand-500/10 dark:text-brand-100",
  gold: "border-gold-300/70 bg-gold-50/80 text-gold-800 dark:border-gold-400/20 dark:bg-gold-500/10 dark:text-gold-100",
  emerald:
    "border-emerald-300/70 bg-emerald-50/80 text-emerald-800 dark:border-emerald-400/20 dark:bg-emerald-500/10 dark:text-emerald-100",
  rose: "border-rose-300/70 bg-rose-50/80 text-rose-800 dark:border-rose-400/20 dark:bg-rose-500/10 dark:text-rose-100",
};

export function PredictionCard({
  label,
  value,
  detail,
  icon,
  tone = "brand",
}: PredictionCardProps) {
  return (
    <article className={cn("rounded-lg border p-4", toneClass[tone])}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-widest opacity-75">
            {label}
          </p>
          <p className="mt-2 truncate font-display text-2xl font-semibold tabular-nums">
            {value}
          </p>
        </div>
        {icon && (
          <span
            aria-hidden="true"
            className="grid h-10 w-10 flex-shrink-0 place-items-center rounded-md bg-white/60 dark:bg-white/10"
          >
            {icon}
          </span>
        )}
      </div>
      {detail && <p className="mt-3 text-sm opacity-80">{detail}</p>}
    </article>
  );
}
