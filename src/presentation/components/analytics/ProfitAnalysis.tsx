import { ArrowDownRight, ArrowUpRight, WalletCards } from "lucide-react";
import type { AnalyticsSummary } from "@/types/analytics";
import { formatCurrency } from "@/presentation/lib/formatters";
import { cn } from "@/presentation/lib/cn";

export function ProfitAnalysis({
  invested,
  earned,
  balance,
  balanceTrend,
}: Pick<AnalyticsSummary, "invested" | "earned" | "balance" | "balanceTrend">) {
  const positive = balanceTrend === "positive";

  return (
    <section className="rounded-lg border border-soft bg-surface p-5 shadow-card">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-muted">
            Balance
          </p>
          <h3 className="mt-1 font-display text-lg font-semibold text-strong">
            Analisis financiero
          </h3>
        </div>
        <span
          className={cn(
            "grid h-10 w-10 place-items-center rounded-md",
            positive
              ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-200"
              : "bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-200",
          )}
        >
          <WalletCards className="h-5 w-5" aria-hidden="true" />
        </span>
      </div>

      <div className="mt-5 rounded-lg border border-soft bg-elevated p-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm text-muted">Ganado menos invertido</p>
            <p
              className={cn(
                "mt-1 font-display text-3xl font-semibold tabular-nums",
                positive
                  ? "text-emerald-700 dark:text-emerald-200"
                  : balanceTrend === "negative"
                    ? "text-rose-700 dark:text-rose-200"
                    : "text-strong",
              )}
            >
              {formatCurrency(balance)}
            </p>
          </div>
          {positive ? (
            <ArrowUpRight className="h-6 w-6 text-emerald-600" aria-hidden="true" />
          ) : (
            <ArrowDownRight className="h-6 w-6 text-rose-600" aria-hidden="true" />
          )}
        </div>
      </div>

      <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
        <div className="rounded-lg border border-soft bg-elevated p-3">
          <dt className="text-muted">Invertido</dt>
          <dd className="mt-1 font-semibold tabular-nums text-strong">
            {formatCurrency(invested)}
          </dd>
        </div>
        <div className="rounded-lg border border-soft bg-elevated p-3">
          <dt className="text-muted">Ganado</dt>
          <dd className="mt-1 font-semibold tabular-nums text-strong">
            {formatCurrency(earned)}
          </dd>
        </div>
      </dl>
    </section>
  );
}
