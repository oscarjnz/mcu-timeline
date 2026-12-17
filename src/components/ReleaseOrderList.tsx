"use client";

import type { FilmVersion, TimelineEntry } from "@/types/timeline";
import { useLanguage } from "@/lib/language-context";
import { getReleaseDate, getReleaseYear } from "@/lib/tmdb";
import { TimelineEntryCard } from "@/components/TimelineEntryCard";
import { filmVersions } from "@/data/versions";
import { formatVersionDate } from "@/lib/versions";
import { SeasonGroupCard } from "@/components/SeasonGroupCard";
import { groupSeasonParts } from "@/lib/episode-groups";

interface ReleaseOrderListProps {
  entries: TimelineEntry[];
  onOpenEntry: (id: string) => void;
}

/**
 * En orden de estreno, cada versión nueva (extendida, reestreno, alternativa)
 * aparece como su propio estreno en su fecha real, enlazada a su película.
 */
type ReleaseItem =
  | { kind: "entry"; entry: TimelineEntry; date: string | null; year: number | null }
  | { kind: "version"; entry: TimelineEntry; version: FilmVersion; date: string; year: number };

interface YearGroup {
  year: number | null;
  items: ReleaseItem[];
}

function buildItems(entries: TimelineEntry[]): ReleaseItem[] {
  const items: ReleaseItem[] = entries.map((entry) => ({
    kind: "entry",
    entry,
    date: getReleaseDate(entry.id),
    year: getReleaseYear(entry.id),
  }));
  for (const entry of entries) {
    const data = filmVersions[entry.id];
    if (!data) continue;
    const theatricalDate = data.versions.find((version) => version.kind === "theatrical")?.date;
    for (const version of data.versions) {
      // La versión de cines ya es la tarjeta de la película; una variante del
      // mismo día (ej. otra escena post-créditos) no es un estreno aparte.
      if (version.kind === "theatrical" || version.date === theatricalDate) continue;
      items.push({ kind: "version", entry, version, date: version.date, year: Number(version.date.slice(0, 4)) });
    }
  }
  return items.sort((a, b) => {
    if (a.date && b.date) return a.date < b.date ? -1 : a.date > b.date ? 1 : 0;
    if (a.date) return -1;
    if (b.date) return 1;
    // Sin fecha de estreno resuelta (ej. entradas sin match en TMDB): al final, por orden narrativo.
    return a.entry.order - b.entry.order;
  });
}

function groupByYear(items: ReleaseItem[]): YearGroup[] {
  const groups: YearGroup[] = [];
  for (const item of items) {
    const last = groups[groups.length - 1];
    if (last && last.year === item.year) {
      last.items.push(item);
    } else {
      groups.push({ year: item.year, items: [item] });
    }
  }
  return groups;
}

export function ReleaseOrderList({ entries, onOpenEntry }: ReleaseOrderListProps) {
  const { language } = useLanguage();
  const groups = groupByYear(buildItems(entries));

  if (groups.length === 0) {
    return (
      <p className="py-8 text-sm text-zinc-500 dark:text-zinc-400">
        {language === "es"
          ? "No hay entradas para los filtros seleccionados."
          : "No entries match the selected filters."}
      </p>
    );
  }

  return (
    <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
      {groups.map((group) => (
        <section key={`${group.year ?? "unknown"}-${group.items[0].entry.id}`} className="py-8">
          <header className="mb-4">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
              {group.year ?? (language === "es" ? "Sin fecha de estreno" : "No release date")}
            </h2>
          </header>
          <div className="flex flex-col gap-4">
            {groupSeasonParts(group.items, (item) => (item.kind === "entry" ? item.entry : null)).map((grouped) => {
              if (grouped.kind === "season") {
                return (
                  <SeasonGroupCard
                    key={grouped.items[0].entry.id}
                    entries={grouped.items.map((part) => part.entry)}
                    onOpen={onOpenEntry}
                    mode="release"
                  />
                );
              }
              const item = grouped.item;
              return item.kind === "entry" ? (
                <TimelineEntryCard key={item.entry.id} entry={item.entry} onOpen={onOpenEntry} />
              ) : (
                <VersionReleaseRow
                  key={`${item.entry.id}-${item.version.id}`}
                  entry={item.entry}
                  version={item.version}
                  onOpen={onOpenEntry}
                />
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}

const versionKindLabels: Record<FilmVersion["kind"], { es: string; en: string }> = {
  theatrical: { es: "Estreno", en: "Release" },
  extended: { es: "Versión extendida", en: "Extended cut" },
  "re-release": { es: "Reestreno", en: "Re-release" },
  alternate: { es: "Versión alternativa", en: "Alternate version" },
};

function VersionReleaseRow({
  entry,
  version,
  onOpen,
}: {
  entry: TimelineEntry;
  version: FilmVersion;
  onOpen: (id: string) => void;
}) {
  const { language } = useLanguage();
  const es = language === "es";
  const data = filmVersions[entry.id];
  const isDefinitive = data?.definitiveId === version.id;
  const title = es ? entry.titleEs : entry.titleEn;

  return (
    <button
      type="button"
      onClick={() => onOpen(entry.id)}
      className="flex w-full items-start gap-3 rounded-lg border-2 border-dashed border-red-300 bg-red-50/60 p-4 text-left transition-transform duration-150 ease-out active:scale-[0.99] dark:border-red-900 dark:bg-red-950/20"
    >
      <span aria-hidden className="mt-0.5 text-lg leading-none text-red-500">
        ▣
      </span>
      <span className="flex flex-1 flex-col gap-1">
        <span className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wide text-red-700 dark:text-red-400">
            {es ? versionKindLabels[version.kind].es : versionKindLabels[version.kind].en}
          </span>
          {isDefinitive && (
            <span className="rounded-full bg-red-600 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
              ★ {es ? "Definitiva" : "Definitive"}
            </span>
          )}
          <span className="text-xs tabular-nums text-zinc-500 dark:text-zinc-400">
            {formatVersionDate(version.date, language)}
          </span>
        </span>
        <span className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
          {es ? version.nameEs : version.nameEn}
          {(es ? version.nameEs : version.nameEn) !== title && (
            <span className="font-normal text-zinc-500 dark:text-zinc-400"> · {title}</span>
          )}
        </span>
        <span className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
          {es ? version.summaryEs : version.summaryEn}
        </span>
        <span className="text-xs text-zinc-500 dark:text-zinc-400">
          {es ? version.outletEs : version.outletEn}
          {(version.runtimeLabelEs || version.runtimeLabelEn) && ` · ${es ? version.runtimeLabelEs : version.runtimeLabelEn}`}
        </span>
      </span>
    </button>
  );
}
