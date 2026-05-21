"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  Clock3,
  ListChecks,
  Plus,
  Trophy,
} from "lucide-react";
import { Container } from "@/presentation/components/layout/Container";
import { PageHeader } from "@/presentation/components/layout/PageHeader";
import { StatCard } from "@/presentation/components/dashboard/StatCard";
import { LuckPrediction } from "@/presentation/components/analytics/LuckPrediction";
import { TicketCardSkeleton } from "@/presentation/components/tickets/TicketCardSkeleton";
import { EmptyState } from "@/presentation/components/ui/EmptyState";
import { Alert } from "@/presentation/components/ui/Alert";
import {
  GameTypeBadge,
  StatusBadge,
} from "@/presentation/components/ui/Badge";
import {
  formatCurrency,
  formatDateShort,
  formatRelative,
} from "@/presentation/lib/formatters";
import { useTicketsQuery } from "@/presentation/hooks/useTickets";
import { useAuth } from "@/presentation/hooks/useAuth";

export default function DashboardPage() {
  const { user } = useAuth();
  const [now] = useState(() => Date.now());
  const { data, isLoading, isError, error, refetch } = useTicketsQuery({
    pageSize: 100,
  });

  const stats = useMemo(() => {
    const tickets = data?.items ?? [];
    const upcoming = tickets
      .filter((ticket) => ticket.gameDate.getTime() > now)
      .sort((a, b) => a.gameDate.getTime() - b.gameDate.getTime());
    const pending = tickets.filter((ticket) => ticket.status === "Pendiente");
    const won = tickets.filter((ticket) => ticket.status === "Ganado");
    const lost = tickets.filter((ticket) => ticket.status === "Perdido");
    return { tickets, upcoming, pending, won, lost };
  }, [data, now]);

  return (
    <Container size="wide" className="space-y-8">
      <PageHeader
        eyebrow={`Hola, ${user?.name?.split(" ")[0] ?? ""}`}
        title="Centro de control"
        description="Revisa tus boletas, tendencias y resultados desde un tablero mas claro y directo."
        actions={
          <Link
            href="/tickets/new"
            className="inline-flex h-11 items-center gap-2 rounded-lg bg-ink-900 px-5 text-sm font-medium text-white shadow-glow transition-colors hover:bg-brand-600 dark:bg-brand-500 dark:hover:bg-brand-400"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Nueva boleta
          </Link>
        }
      />

      {isError && (
        <Alert variant="error">
          {error instanceof Error ? error.message : "No se pudo cargar la informacion."}{" "}
          <button
            type="button"
            className="ml-2 font-semibold underline"
            onClick={() => refetch()}
          >
            Reintentar
          </button>
        </Alert>
      )}

      <section
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        aria-label="Resumen"
      >
        <StatCard
          label="Total registradas"
          value={isLoading ? "..." : stats.tickets.length}
          hint="Acumulado en tu cuenta"
          tone="brand"
          icon={<ListChecks className="h-5 w-5" />}
        />
        <StatCard
          label="Proximos sorteos"
          value={isLoading ? "..." : stats.upcoming.length}
          hint="Fechas a futuro"
          tone="gold"
          icon={<CalendarDays className="h-5 w-5" />}
        />
        <StatCard
          label="Pendientes"
          value={isLoading ? "..." : stats.pending.length}
          hint="Esperando resultado"
          tone="emerald"
          icon={<Clock3 className="h-5 w-5" />}
        />
        <StatCard
          label="Ganados"
          value={isLoading ? "..." : stats.won.length}
          hint={`${stats.lost.length} perdidos`}
          tone="rose"
          icon={<Trophy className="h-5 w-5" />}
        />
      </section>

      <LuckPrediction tickets={stats.tickets} loading={isLoading} />

      <section className="grid gap-6 lg:grid-cols-2" aria-label="Listados">
        <div className="rounded-lg border border-soft bg-surface shadow-card">
          <div className="flex items-center justify-between border-b border-soft px-5 py-4">
            <div>
              <h2 className="font-display text-lg font-semibold text-strong">
                Proximos sorteos
              </h2>
              <p className="text-xs text-muted">Ordenados por fecha</p>
            </div>
            <Link
              href="/tickets"
              className="text-xs font-semibold text-brand-600 hover:underline dark:text-brand-300"
            >
              <span className="inline-flex items-center gap-1">
                Ver todo <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </Link>
          </div>
          <ul className="divide-y divide-soft">
            {isLoading
              ? Array.from({ length: 3 }).map((_, index) => (
                  <li key={index} className="px-5 py-4">
                    <TicketCardSkeleton />
                  </li>
                ))
              : stats.upcoming.slice(0, 5).map((ticket) => (
                  <li key={ticket.id} className="px-5 py-4">
                    <Link
                      href={`/tickets/${ticket.id}`}
                      className="flex items-center justify-between gap-3 rounded-lg ring-focus"
                    >
                      <div className="min-w-0">
                        <p className="truncate font-medium text-strong">
                          {ticket.title}
                        </p>
                        <div className="mt-1 flex flex-wrap items-center gap-1.5">
                          <GameTypeBadge gameType={ticket.gameType} />
                          <span className="text-xs text-muted">
                            {formatRelative(ticket.gameDate)}
                          </span>
                        </div>
                      </div>
                      <span className="rounded-md bg-brand-50 px-2.5 py-1.5 text-xs font-semibold text-brand-700 dark:bg-brand-500/15 dark:text-brand-200">
                        {formatDateShort(ticket.gameDate)}
                      </span>
                    </Link>
                  </li>
                ))}
            {!isLoading && stats.upcoming.length === 0 && (
              <li className="px-5 py-10">
                <EmptyState
                  title="Sin sorteos proximos"
                  description="Cuando agregues una boleta con fecha futura aparecera aqui."
                  action={
                    <Link
                      href="/tickets/new"
                      className="inline-flex h-10 items-center rounded-lg bg-ink-900 px-4 text-sm font-medium text-white shadow-glow hover:bg-brand-600 dark:bg-brand-500"
                    >
                      Registrar boleta
                    </Link>
                  }
                />
              </li>
            )}
          </ul>
        </div>

        <div className="rounded-lg border border-soft bg-surface shadow-card">
          <div className="flex items-center justify-between border-b border-soft px-5 py-4">
            <div>
              <h2 className="font-display text-lg font-semibold text-strong">
                Boletas pendientes
              </h2>
              <p className="text-xs text-muted">Aun por revisar</p>
            </div>
            <Link
              href="/tickets"
              className="text-xs font-semibold text-brand-600 hover:underline dark:text-brand-300"
            >
              <span className="inline-flex items-center gap-1">
                Ver todo <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </Link>
          </div>
          <ul className="divide-y divide-soft">
            {isLoading
              ? Array.from({ length: 3 }).map((_, index) => (
                  <li key={index} className="px-5 py-4">
                    <TicketCardSkeleton />
                  </li>
                ))
              : stats.pending.slice(0, 5).map((ticket) => (
                  <li key={ticket.id} className="px-5 py-4">
                    <Link
                      href={`/tickets/${ticket.id}`}
                      className="flex items-center justify-between gap-3 rounded-lg ring-focus"
                    >
                      <div className="min-w-0">
                        <p className="truncate font-medium text-strong">
                          {ticket.title}
                        </p>
                        <div className="mt-1 flex flex-wrap items-center gap-1.5">
                          <StatusBadge status={ticket.status} />
                          {ticket.gameNumber && (
                            <span className="font-mono text-xs text-muted">
                              #{ticket.gameNumber}
                            </span>
                          )}
                        </div>
                      </div>
                      <span className="text-xs font-medium text-strong">
                        {formatCurrency(ticket.amount)}
                      </span>
                    </Link>
                  </li>
                ))}
            {!isLoading && stats.pending.length === 0 && (
              <li className="px-5 py-10">
                <EmptyState
                  title="No hay pendientes"
                  description="Cuando registres una boleta con estado Pendiente aparecera aqui."
                  action={
                    <Link
                      href="/tickets/new"
                      className="inline-flex h-10 items-center rounded-lg bg-brand-50 px-4 text-sm font-medium text-brand-700 hover:bg-brand-100 dark:bg-brand-500/15 dark:text-brand-200"
                    >
                      Registrar boleta
                    </Link>
                  }
                />
              </li>
            )}
          </ul>
        </div>
      </section>
    </Container>
  );
}
