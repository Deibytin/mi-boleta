import type { ReactNode } from "react";
import { cn } from "@/presentation/lib/cn";

type StatCardProps = {
  label: string;
  value: ReactNode;
  hint?: string;
  icon?: ReactNode;
  tone?: "brand" | "gold" | "emerald" | "rose";
};

const toneConfig: Record<
  NonNullable<StatCardProps["tone"]>,
  { icon: string; border: string; rail: string }
> = {
  brand: {
    icon: "bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-200",
    border: "hover:border-brand-400/50",
    rail: "bg-brand-500",
  },
  gold: {
    icon: "bg-gold-50 text-gold-700 dark:bg-gold-500/15 dark:text-gold-200",
    border: "hover:border-gold-400/50",
    rail: "bg-gold-500",
  },
  emerald: {
    icon: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-200",
    border: "hover:border-emerald-400/50",
    rail: "bg-emerald-500",
  },
  rose: {
    icon: "bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-200",
    border: "hover:border-rose-400/50",
    rail: "bg-rose-500",
  },
};

export function StatCard({
  label,
  value,
  hint,
  icon,
  tone = "brand",
}: StatCardProps) {
  const cfg = toneConfig[tone];

  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-lg border border-soft bg-surface p-5 shadow-card transition-colors duration-200",
        cfg.border,
      )}
    >
      <div
        aria-hidden="true"
        className={cn("absolute inset-y-0 left-0 w-1", cfg.rail)}
      />

      <div className="relative flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-muted">
            {label}
          </p>
          <p className="mt-2 font-display text-3xl font-bold tabular-nums text-strong">
            {value}
          </p>
          {hint && (
            <p className="mt-1 text-xs text-muted">{hint}</p>
          )}
        </div>

        {icon && (
          <div
            aria-hidden="true"
            className={cn(
              "grid h-11 w-11 flex-shrink-0 place-items-center rounded-lg",
              cfg.icon,
            )}
          >
            {icon}
          </div>
        )}
      </div>
    </div>
  );
}
