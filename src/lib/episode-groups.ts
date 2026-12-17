import type { TimelineEntry } from "@/types/timeline";

/**
 * Algunas temporadas están partidas en varias entradas porque en la cronología
 * se intercalan con otras entregas (ej. Luke Cage T1 con Daredevil T2). Cuando
 * esas partes quedan seguidas en pantalla (orden de estreno, o partes
 * consecutivas en la cronología), se muestran como una sola tarjeta.
 */

const EPISODE_SUFFIX = /^(.*?),\s*Episodes?\s+(\d+(?:-\d+)?)$/;

export interface EpisodePart {
  /** Título de la temporada sin el sufijo de episodios (ej. "Luke Cage Season 1"). */
  base: string;
  /** Episodios de esta parte (ej. "1", "3-4"). */
  episodes: string;
}

export function splitEpisodeTitle(title: string): EpisodePart | null {
  const match = EPISODE_SUFFIX.exec(title);
  return match ? { base: match[1], episodes: match[2] } : null;
}

export type GroupedItem<T> =
  | { kind: "single"; item: T }
  | { kind: "season"; base: string; items: T[] };

/** Junta en un grupo las entradas consecutivas que son partes de la misma temporada. */
export function groupSeasonParts<T>(items: T[], getEntry: (item: T) => TimelineEntry | null): GroupedItem<T>[] {
  const result: GroupedItem<T>[] = [];
  for (const item of items) {
    const entry = getEntry(item);
    const part = entry ? splitEpisodeTitle(entry.titleEn) : null;
    const last = result[result.length - 1];
    if (part && last) {
      if (last.kind === "season" && last.base === part.base) {
        last.items.push(item);
        continue;
      }
      if (last.kind === "single") {
        const lastEntry = getEntry(last.item);
        const lastPart = lastEntry ? splitEpisodeTitle(lastEntry.titleEn) : null;
        if (lastPart && lastPart.base === part.base) {
          result[result.length - 1] = { kind: "season", base: part.base, items: [last.item, item] };
          continue;
        }
      }
    }
    result.push({ kind: "single", item });
  }
  return result;
}
