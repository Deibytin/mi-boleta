import type { ReactNode } from "react";
import type { GameType, TicketStatus } from "@/domain/entities/Ticket";
import { cn } from "@/presentation/lib/cn";

const STATUS_STYLES: Record<TicketStatus, string> = {
  Pendiente:
    "bg-amber-50 text-amber-800 ring-1 ring-amber-300/70 dark:bg-amber-500/12 dark:text-amber-200 dark:ring-amber-400/25",
  Ganado:
    "bg-emerald-50 text-emerald-800 ring-1 ring-emerald-300/70 dark:bg-emerald-500/12 dark:text-emerald-200 dark:ring-emerald-400/25",
  Perdido:
    "bg-rose-50 text-rose-800 ring-1 ring-rose-300/70 dark:bg-rose-500/12 dark:text-rose-200 dark:ring-rose-400/25",
};

function gameTypeCode(gameType: GameType): string {
  if (gameType === "Rifa") return "RF";
  if (gameType === "Sorteo") return "ST";
  if (gameType === "Boleta") return "BL";
  if (gameType === "Juego ocasional") return "JO";
  return "LT";
}

export function StatusBadge({ status }: { status: TicketStatus }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold",
        STATUS_STYLES[status],
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "h-1.5 w-1.5 rounded-full",
          status === "Pendiente" && "bg-amber-500",
          status === "Ganado" && "bg-emerald-500",
          status === "Perdido" && "bg-rose-500",
        )}
      />
      {status}
    </span>
  );
}

export function GameTypeBadge({ gameType }: { gameType: GameType }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-md border border-soft bg-elevated px-2.5 py-1 text-xs font-medium text-strong">
      <span
        aria-hidden="true"
        className="font-mono text-[10px] font-bold text-brand-600 dark:text-brand-300"
      >
        {gameTypeCode(gameType)}
      </span>
      {gameType}
    </span>
  );
}

export function Chip({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-md border border-soft bg-elevated px-2.5 py-1 text-xs font-medium text-strong",
        className,
      )}
    >
      {children}
    </span>
  );
}
