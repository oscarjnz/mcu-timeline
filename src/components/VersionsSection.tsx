"use client";

import { useState } from "react";
import type { EntryVersions, FilmVersion, VersionChange, VersionChangeKind } from "@/types/timeline";
import { useLanguage } from "@/lib/language-context";
import { timeline } from "@/data/timeline";
import { formatVersionDate } from "@/lib/versions";

const changeStyles: Record<VersionChangeKind, { symbol: string; es: string; en: string; className: string }> = {
  added: {
    symbol: "+",
    es: "Nueva",
    en: "New",
    className: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300",
  },
  extended: {
    symbol: "↔",
    es: "Extendida",
    en: "Extended",
    className: "bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300",
  },
  replaced: {
    symbol: "↻",
    es: "Cambiada",
    en: "Changed",
    className: "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300",
  },
  removed: {
    symbol: "−",
    es: "Quitada",
    en: "Removed",
    className: "bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300",
  },
  visual: {
    symbol: "◐",
    es: "Imagen",
    en: "Visual",
    className: "bg-violet-100 text-violet-800 dark:bg-violet-950 dark:text-violet-300",
  },
};

const kindLabels: Record<FilmVersion["kind"], { es: string; en: string }> = {
  theatrical: { es: "Cines", en: "Theatrical" },
  extended: { es: "Extendida", en: "Extended" },
  "re-release": { es: "Reestreno", en: "Re-release" },
  alternate: { es: "Alternativa", en: "Alternate" },
};

interface VersionsSectionProps {
  data: EntryVersions;
  onOpenEntry?: (id: string) => void;
}

/**
 * Compara las versiones de una película: barras de duración (que también sirven
 * para elegir la versión), veredicto de cuál ver y, detrás de un botón porque
 * describe escenas, la lista de qué añade, cambia o quita cada versión.
 */
export function VersionsSection({ data, onOpenEntry }: VersionsSectionProps) {
  const { language } = useLanguage();
  const es = language === "es";
  const [selectedId, setSelectedId] = useState(data.definitiveId);
  const [changesRevealed, setChangesRevealed] = useState(false);

  const theatrical = data.versions.find((version) => version.kind === "theatrical");
  const baseRuntime = theatrical?.runtime ?? null;
  const maxRuntime = Math.max(...data.versions.map((version) => version.runtime ?? 0));
  const selected = data.versions.find((version) => version.id === selectedId) ?? data.versions[0];

  return (
    <section className="rounded-lg border border-zinc-200 dark:border-zinc-800">
      <header className="flex items-baseline justify-between gap-3 border-b border-zinc-200 px-4 py-3 dark:border-zinc-800">
        <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
          {es ? "Versiones de esta película" : "Versions of this film"}
        </h3>
        <span className="text-xs text-zinc-500 dark:text-zinc-400">
          {data.versions.length} {es ? "versiones" : "versions"}
        </span>
      </header>

      <div className="flex flex-col gap-4 p-4">
        <div className="rounded-md border-l-4 border-red-600 bg-red-50 px-3 py-2.5 dark:bg-red-950/40">
          <p className="text-xs font-semibold uppercase tracking-wide text-red-700 dark:text-red-400">
            {es ? "¿Cuál ver?" : "Which one to watch?"}
          </p>
          <p className="mt-1 text-sm leading-relaxed text-zinc-800 dark:text-zinc-200">
            {es ? data.verdictEs : data.verdictEn}
          </p>
        </div>

        <div role="tablist" aria-label={es ? "Versiones" : "Versions"} className="flex flex-col gap-1.5">
          {data.versions.map((version) => {
            const isSelected = version.id === selected.id;
            const isDefinitive = version.id === data.definitiveId;
            const runtime = version.runtime;
            const extra = runtime && baseRuntime ? runtime - baseRuntime : 0;
            const basePct = runtime && maxRuntime ? ((extra > 0 ? baseRuntime! : runtime) / maxRuntime) * 100 : 0;
            const extraPct = extra > 0 && maxRuntime ? (extra / maxRuntime) * 100 : 0;
            return (
              <button
                key={version.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedId(version.id)}
                className={`rounded-md border px-3 py-2 text-left transition-[background-color,border-color,transform] duration-150 ease-out active:scale-[0.98] ${
                  isSelected
                    ? "border-zinc-900 bg-zinc-50 dark:border-zinc-200 dark:bg-zinc-900"
                    : "border-transparent hover:bg-zinc-50 dark:hover:bg-zinc-900/60"
                }`}
              >
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                  <span className="text-sm font-medium text-zinc-900 dark:text-zinc-50">
                    {es ? version.nameEs : version.nameEn}
                  </span>
                  {isDefinitive && (
                    <span className="rounded-full bg-red-600 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
                      ★ {es ? "Definitiva" : "Definitive"}
                    </span>
                  )}
                  <span className="ml-auto text-xs tabular-nums text-zinc-500 dark:text-zinc-400">
                    {formatVersionDate(version.date, language)}
                  </span>
                </div>
                <div className="mt-1.5 flex items-center gap-2">
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
                    {runtime ? (
                      <div className="flex h-full">
                        <div
                          className="h-full bg-zinc-400 dark:bg-zinc-500"
                          style={{ width: `${basePct}%` }}
                        />
                        {extraPct > 0 && <div className="h-full bg-red-600" style={{ width: `${extraPct}%` }} />}
                      </div>
                    ) : (
                      <div className="h-full w-full bg-[repeating-linear-gradient(90deg,transparent_0_6px,rgb(161_161_170/0.5)_6px_8px)]" />
                    )}
                  </div>
                  <span className="w-20 shrink-0 text-right text-xs tabular-nums text-zinc-600 dark:text-zinc-300">
                    {runtime ? (
                      <>
                        {runtime} min
                        {extra > 0 && <span className="ml-1 font-semibold text-red-600 dark:text-red-400">+{extra}</span>}
                      </>
                    ) : (
                      <span className="text-zinc-400">{es ? "sin dato" : "n/a"}</span>
                    )}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-2 text-sm">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-zinc-200 px-2 py-0.5 text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-200">
              {es ? kindLabels[selected.kind].es : kindLabels[selected.kind].en}
            </span>
            <span className="text-xs text-zinc-500 dark:text-zinc-400">{es ? selected.outletEs : selected.outletEn}</span>
          </div>
          <p className="leading-relaxed text-zinc-700 dark:text-zinc-300">{es ? selected.summaryEs : selected.summaryEn}</p>
          {(selected.runtimeLabelEs || selected.runtimeLabelEn) && (
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              <span className="font-medium">{es ? "Duración: " : "Runtime: "}</span>
              {es ? selected.runtimeLabelEs : selected.runtimeLabelEn}
            </p>
          )}
          {(selected.whereEs || selected.whereEn) && (
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              <span className="font-medium">{es ? "Dónde verla: " : "Where to watch: "}</span>
              {es ? selected.whereEs : selected.whereEn}
            </p>
          )}

          {selected.changes && selected.changes.length > 0 && (
            <div className="mt-1">
              {changesRevealed ? (
                <ChangeList changes={selected.changes} onOpenEntry={onOpenEntry} />
              ) : (
                <button
                  type="button"
                  onClick={() => setChangesRevealed(true)}
                  className="rounded-full border border-amber-500 bg-amber-100 px-3 py-1.5 text-sm font-medium text-amber-800 transition-transform duration-150 ease-out hover:bg-amber-200 active:scale-[0.97] dark:border-amber-500 dark:bg-amber-950 dark:text-amber-300 dark:hover:bg-amber-900"
                >
                  {es
                    ? `Ver qué cambia en esta versión (${selected.changes.length}) · describe escenas`
                    : `See what this version changes (${selected.changes.length}) · describes scenes`}
                </button>
              )}
            </div>
          )}
        </div>

        <p className="text-[11px] leading-relaxed text-zinc-400 dark:text-zinc-500">
          {es ? "Fuentes: " : "Sources: "}
          {data.sources.map((source, index) => (
            <span key={source.url}>
              {index > 0 && " · "}
              <a
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-zinc-300 underline-offset-2 hover:text-red-600 dark:decoration-zinc-600 dark:hover:text-red-400"
              >
                {source.label}
              </a>
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}

function ChangeList({ changes, onOpenEntry }: { changes: VersionChange[]; onOpenEntry?: (id: string) => void }) {
  const { language } = useLanguage();
  const es = language === "es";
  const inFilm = changes.filter((change) => !change.credits);
  const inCredits = changes.filter((change) => change.credits);
  const groups = [
    { key: "film", label: es ? "En la película" : "In the film", items: inFilm },
    { key: "credits", label: es ? "En los créditos" : "In the credits", items: inCredits },
  ].filter((group) => group.items.length > 0);

  return (
    <div className="flex flex-col gap-3">
      {groups.map((group) => (
        <div key={group.key}>
          {groups.length > 1 && (
            <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
              {group.label}
            </p>
          )}
          <ul className="flex flex-col gap-2">
            {group.items.map((change, index) => {
              const style = changeStyles[change.kind];
              const target = change.happensAfterId
                ? timeline.find((entry) => entry.id === change.happensAfterId)
                : undefined;
              return (
                <li key={index} className="flex gap-2.5">
                  <span
                    className={`mt-0.5 inline-flex h-5 shrink-0 items-center gap-1 rounded px-1.5 text-[10px] font-bold uppercase ${style.className}`}
                    title={es ? style.es : style.en}
                  >
                    <span aria-hidden>{style.symbol}</span>
                    {es ? style.es : style.en}
                  </span>
                  <div className="flex-1">
                    <p className="leading-relaxed text-zinc-700 dark:text-zinc-300">{es ? change.textEs : change.textEn}</p>
                    {target && (
                      <p className="mt-1 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                        <span className="font-semibold text-red-600 dark:text-red-400">
                          {es ? "📍 En la cronología: " : "📍 In the timeline: "}
                        </span>
                        {es ? change.happensNoteEs : change.happensNoteEn}{" "}
                        {onOpenEntry && (
                          <button
                            type="button"
                            onClick={() => onOpenEntry(target.id)}
                            className="font-medium text-red-600 underline underline-offset-2 hover:text-red-700 dark:text-red-400"
                          >
                            {es ? `Ir a ${target.titleEs}` : `Go to ${target.titleEn}`}
                          </button>
                        )}
                      </p>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}
