"use client";

import { useLanguage } from "@/lib/language-context";
import { THEATRICAL_RELEASES } from "@/lib/release-status";
import { useReleased } from "@/lib/use-countdown";

/**
 * Insignia de estreno en cines para las entradas de `THEATRICAL_RELEASES`.
 * Antes de la hora oficial dice "Estreno 18 dic"; desde ese instante (sin
 * recargar) pasa a "En cines". En SSR no se muestra nada.
 */
export function TheatersBadge({ entryId }: { entryId: string }) {
  const { language } = useLanguage();
  const date = THEATRICAL_RELEASES[entryId];
  const released = useReleased(date);
  if (!date || released === null) return null;

  if (!released) {
    const day = new Intl.DateTimeFormat(language === "es" ? "es-DO" : "en-US", {
      day: "numeric",
      month: "short",
      timeZone: "America/New_York",
    }).format(date);
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-red-100 px-2 py-0.5 text-xs font-semibold text-red-800 dark:bg-red-950 dark:text-red-300">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-500" />
        {language === "es" ? `Estreno ${day}` : `Premieres ${day}`}
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
      {language === "es" ? "En cines" : "In theaters"}
    </span>
  );
}
