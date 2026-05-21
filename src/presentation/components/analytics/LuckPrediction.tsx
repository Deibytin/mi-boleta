"use client";

import { useMemo } from "react";
import {
  Activity,
  CalendarDays,
  Flame,
  Gauge,
  Trophy,
} from "lucide-react";
import type { Ticket } from "@/domain/entities/Ticket";
import { analyzeTickets } from "@/presentation/lib/analytics";
import { PredictionCard } from "./PredictionCard";
import { NumberFrequency } from "./NumberFrequency";
import { GameInsights } from "./GameInsights";
import { ProfitAnalysis } from "./ProfitAnalysis";

type LuckPredictionProps = {
  tickets: Ticket[];
  loading?: boolean;
};

export function LuckPrediction({ tickets, loading = false }: LuckPredictionProps) {
  const analytics = useMemo(() => analyzeTickets(tickets), [tickets]);

  if (loading) {
    return (
      <section className="rounded-lg border border-soft bg-surface p-5 shadow-card">
        <div className="h-8 w-56 skeleton rounded-md" />
        <div className="mt-5 grid gap-3 md:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="h-28 skeleton rounded-lg" />
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="space-y-5" aria-label="Prediccion de suerte">
      <div className="ledger-panel overflow-hidden rounded-lg border border-soft shadow-card">
        <div className="grid gap-5 p-5 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-brand-600 dark:text-brand-300">
              SmartAnalytics
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-strong sm:text-3xl">
              Prediccion de Suerte
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
              Analiza tus tickets, numeros, juegos, fechas, estados y montos para
              descubrir patrones sin consumir APIs externas.
            </p>
            <p className="mt-4 rounded-lg border border-soft bg-surface px-4 py-3 text-sm text-muted">
              {analytics.recommendation}
            </p>
          </div>

          <div className="rounded-lg border border-soft bg-surface p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-muted">
                  Indice de suerte
                </p>
                <p className="mt-2 font-display text-5xl font-semibold tabular-nums text-strong">
                  {analytics.luckIndex}
                  <span className="text-2xl text-muted">/100</span>
                </p>
                <p className="mt-2 text-sm font-medium text-brand-700 dark:text-brand-200">
                  {analytics.luckLabel}
                </p>
              </div>
              <span className="grid h-12 w-12 place-items-center rounded-md bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-200">
                <Gauge className="h-6 w-6" aria-hidden="true" />
              </span>
            </div>
            <div className="mt-5 h-3 overflow-hidden rounded-full bg-ink-100 dark:bg-white/10">
              <div
                className="h-full rounded-full bg-brand-500"
                style={{ width: `${analytics.luckIndex}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {analytics.signals.map((signal, index) => {
          const icons = [
            <Flame key="number" className="h-5 w-5" />,
            <Trophy key="game" className="h-5 w-5" />,
            <Activity key="status" className="h-5 w-5" />,
            <CalendarDays key="day" className="h-5 w-5" />,
          ];

          return (
            <PredictionCard
              key={signal.label}
              label={signal.label}
              value={signal.value}
              detail={signal.detail}
              tone={signal.tone}
              icon={icons[index]}
            />
          );
        })}
      </div>

      <div className="grid gap-5 xl:grid-cols-[0.9fr_1.1fr_0.9fr]">
        <NumberFrequency items={analytics.numberFrequency} />
        <GameInsights
          gameFrequency={analytics.gameFrequency}
          statusFrequency={analytics.statusFrequency}
        />
        <ProfitAnalysis
          invested={analytics.invested}
          earned={analytics.earned}
          balance={analytics.balance}
          balanceTrend={analytics.balanceTrend}
        />
      </div>
    </section>
  );
}
