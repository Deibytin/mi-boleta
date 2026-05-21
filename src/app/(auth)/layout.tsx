"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { BarChart3, CalendarCheck, ShieldCheck } from "lucide-react";
import { useAuthStore } from "@/presentation/stores/authStore";
import { Container } from "@/presentation/components/layout/Container";
import { Logo } from "@/presentation/components/layout/Logo";
import { ThemeToggle } from "@/presentation/components/layout/ThemeToggle";

export default function AuthLayout({ children }: { children: ReactNode }) {
  const router = useRouter();
  const hydrated = useAuthStore((state) => state.hydrated);
  const token = useAuthStore((state) => state.token);

  useEffect(() => {
    if (hydrated && token) {
      router.replace("/dashboard");
    }
  }, [hydrated, token, router]);

  return (
    <div className="relative isolate flex min-h-screen flex-col">
      <header className="border-b border-soft bg-surface/95 backdrop-blur">
        <Container size="wide" className="flex h-16 items-center justify-between">
          <Logo />
          <ThemeToggle />
        </Container>
      </header>

      <main className="flex flex-1 items-center justify-center px-4 py-12">
        <div className="grid w-full max-w-5xl gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div className="hidden lg:block">
            <p className="inline-block border-l-4 border-brand-500 bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-700 dark:bg-brand-500/10 dark:text-brand-200">
              Tu suerte, organizada
            </p>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-tight text-strong xl:text-6xl">
              Nunca mas pierdas de vista una{" "}
              <span className="text-brand-600 dark:text-brand-300">
                boleta importante.
              </span>
            </h1>
            <p className="mt-5 max-w-lg text-base leading-8 text-muted">
              Registra rifas, sorteos y juegos ocasionales. Conserva numeros,
              fechas, valores y resultados en una interfaz limpia para revisar.
            </p>
            <ul className="mt-7 grid max-w-lg gap-3 text-sm text-strong">
              <li className="flex items-center gap-3 rounded-lg border border-soft bg-surface p-3 shadow-card">
                <CalendarCheck className="h-5 w-5 text-teal-500" aria-hidden="true" />
                Dashboard con proximos sorteos
              </li>
              <li className="flex items-center gap-3 rounded-lg border border-soft bg-surface p-3 shadow-card">
                <ShieldCheck className="h-5 w-5 text-emerald-500" aria-hidden="true" />
                Sesion segura con JWT
              </li>
              <li className="flex items-center gap-3 rounded-lg border border-soft bg-surface p-3 shadow-card">
                <BarChart3 className="h-5 w-5 text-brand-500" aria-hidden="true" />
                Analitica de suerte integrada
              </li>
            </ul>
          </div>

          <div className="relative w-full max-w-md justify-self-center">
            <div className="ledger-panel rounded-lg border border-soft p-6 shadow-card sm:p-8 animate-in">
              {children}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
