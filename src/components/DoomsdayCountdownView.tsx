"use client";

import type { TimelineEntry } from "@/types/timeline";
import { useLanguage } from "@/lib/language-context";
import { TimelineEntryCard } from "@/components/TimelineEntryCard";

interface DoomsdayCountdownViewProps {
  entries: TimelineEntry[];
  /** Avengers: Doomsday, si pasa los filtros activos: cierra la lista como destino. */
  finale?: TimelineEntry;
  onOpenEntry: (id: string) => void;
}

export function DoomsdayCountdownView({ entries, finale, onOpenEntry }: DoomsdayCountdownViewProps) {
  const { language } = useLanguage();
  const sorted = entries.slice().sort((a, b) => a.order - b.order);

  return (
    <div className="py-8 lg:pt-6">
      <div className="mb-6 rounded-lg border border-yellow-500 bg-yellow-50 p-4 text-sm text-yellow-900 dark:border-yellow-500 dark:bg-yellow-950 dark:text-yellow-200">
        {language === "es"
          ? "La lista esencial \"Countdown to Doomsday\" que Disney+ publicó para ponerse al día antes de Avengers: Doomsday, que ya está en cines (desde el 16 de diciembre de 2026 en muchos países y el 18 en Estados Unidos): las películas y series que preparan el terreno del multiverso, en su orden cronológico narrativo. Incluye X-Men (2000) y X2, las dos entradas de Earth-10005 que Disney+ confirmó, y aquí se suma VisionQuest, cuyo final conecta directo con la película. Si ya la recorriste, agrega las escenas nuevas de Avengers Endgame: Encore."
          : "Disney+'s \"Countdown to Avengers: Doomsday\" essential watchlist to catch up before Avengers: Doomsday, now in theaters (since December 16, 2026 in many countries and December 18 in the United States): the movies and series that set up the multiverse stakes, in their narrative chronological order. It includes X-Men (2000) and X2, the two Earth-10005 entries Disney+ confirmed, and VisionQuest is added here because its finale leads straight into the film. If you have already gone through it, add the new scenes in Avengers Endgame: Encore."}
      </div>

      {sorted.length === 0 ? (
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          {language === "es"
            ? "No hay entradas para los filtros seleccionados."
            : "No entries match the selected filters."}
        </p>
      ) : (
        <ol className="flex flex-col gap-4">
          {sorted.map((entry, index) => (
            <li key={entry.id} className="flex flex-col gap-1.5">
              <span className="font-mono text-[11px] font-semibold tracking-[0.18em] text-zinc-400 uppercase dark:text-zinc-500">
                {String(index + 1).padStart(2, "0")} / {String(sorted.length).padStart(2, "0")}
              </span>
              <TimelineEntryCard entry={entry} onOpen={onOpenEntry} />
            </li>
          ))}
        </ol>
      )}

      {finale && sorted.length > 0 && (
        <div className="mt-8 flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <span className="h-px flex-1 bg-emerald-700/40" />
            <span className="font-mono text-[11px] font-semibold tracking-[0.2em] text-emerald-600 uppercase dark:text-emerald-400">
              {language === "es" ? "Destino · ya en cines" : "Destination · now in theaters"}
            </span>
            <span className="h-px flex-1 bg-emerald-700/40" />
          </div>
          <TimelineEntryCard entry={finale} onOpen={onOpenEntry} />
        </div>
      )}
    </div>
  );
}
