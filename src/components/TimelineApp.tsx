"use client";

import { useEffect, useMemo, useState } from "react";
import { phases } from "@/data/phases";
import { timeline } from "@/data/timeline";
import type { EntryType, PhaseNumber, TimelineEntry } from "@/types/timeline";
import { LanguageProvider, useLanguage } from "@/lib/language-context";
import { SpoilerProvider } from "@/lib/spoiler-context";
import { LanguageToggle } from "@/components/LanguageToggle";
import { SpoilerToggle } from "@/components/SpoilerToggle";
import { PhaseNav } from "@/components/PhaseNav";
import { DesktopSidebar, viewOptions } from "@/components/DesktopSidebar";
import { TypeFilters } from "@/components/TypeFilters";
import { MoviesOnlyToggle } from "@/components/MoviesOnlyToggle";
import { ViewModeToggle, type ViewMode } from "@/components/ViewModeToggle";
import { PhaseSection } from "@/components/PhaseSection";
import { ReleaseOrderList } from "@/components/ReleaseOrderList";
import { DoomsdayCountdownView } from "@/components/DoomsdayCountdownView";
import { EntryDetailModal } from "@/components/EntryDetailModal";
import { DoomsdayTimer } from "@/components/DoomsdayTimer";
import { DoomsdayBubble } from "@/components/DoomsdayBubble";

const allTypes: EntryType[] = ["movie", "tv", "one-shot", "special"];

interface PhaseRun {
  key: string;
  sectionId: string;
  phaseNumber: number;
  entries: TimelineEntry[];
}

// Agrupa la lista ya ordenada por `order` en "corridas" consecutivas del mismo
// numero de fase. Con la Fase 0 (X-Men) intercalada por su propia fecha
// in-universe, una fase del UCM puede partirse en varias corridas separadas
// por peliculas de X-Men; cada corrida se renderiza como su propia seccion,
// pero solo la primera corrida de cada numero de fase recibe el id
// `phase-{numero}` que usa la nav sticky para saltar a ella.
function groupIntoRuns(sortedEntries: TimelineEntry[]): PhaseRun[] {
  const runs: PhaseRun[] = [];
  const seenPhases = new Set<number>();
  for (const entry of sortedEntries) {
    const last = runs[runs.length - 1];
    if (last && last.phaseNumber === entry.phase) {
      last.entries.push(entry);
      continue;
    }
    const isFirstRunForPhase = !seenPhases.has(entry.phase);
    seenPhases.add(entry.phase);
    runs.push({
      key: `${entry.phase}-${runs.length}`,
      sectionId: isFirstRunForPhase ? `phase-${entry.phase}` : `phase-${entry.phase}-run-${runs.length}`,
      phaseNumber: entry.phase,
      entries: [entry],
    });
  }
  return runs;
}

function TimelineContent() {
  const { language } = useLanguage();
  const [activeTypes, setActiveTypes] = useState<Set<EntryType>>(new Set(allTypes));
  const [moviesOnly, setMoviesOnly] = useState(false);
  const [viewMode, setViewMode] = useState<ViewMode>("chronological");
  const [activePhase, setActivePhase] = useState(1);
  const [selectedEntryId, setSelectedEntryId] = useState<string | null>(null);

  useEffect(() => {
    function readFromUrl() {
      const params = new URLSearchParams(window.location.search);
      setSelectedEntryId(params.get("entry"));
    }
    readFromUrl();
    window.addEventListener("popstate", readFromUrl);
    return () => window.removeEventListener("popstate", readFromUrl);
  }, []);

  function openEntry(id: string) {
    const url = new URL(window.location.href);
    url.searchParams.set("entry", id);
    window.history.pushState({ entryModal: true }, "", url);
    setSelectedEntryId(id);
  }

  function closeEntry() {
    if ((window.history.state as { entryModal?: boolean } | null)?.entryModal) {
      window.history.back();
      return;
    }
    const url = new URL(window.location.href);
    url.searchParams.delete("entry");
    window.history.replaceState({}, "", url);
    setSelectedEntryId(null);
  }

  function toggleType(type: EntryType) {
    setActiveTypes((prev) => {
      const next = new Set(prev);
      if (next.has(type)) {
        next.delete(type);
      } else {
        next.add(type);
      }
      return next.size === 0 ? new Set(allTypes) : next;
    });
  }

  const filteredEntries = useMemo(() => {
    return timeline.filter(
      (entry) => activeTypes.has(entry.type) && (!moviesOnly || entry.type === "movie"),
    );
  }, [activeTypes, moviesOnly]);

  const runs = useMemo(() => {
    if (viewMode !== "chronological") return [];
    const sorted = filteredEntries.slice().sort((a, b) => a.order - b.order);
    return groupIntoRuns(sorted);
  }, [filteredEntries, viewMode]);

  const phaseCounts = useMemo(() => {
    const counts = { 0: 0, 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 } as Record<PhaseNumber, number>;
    for (const entry of filteredEntries) counts[entry.phase] += 1;
    return counts;
  }, [filteredEntries]);

  function openDoomsdayView() {
    setViewMode("doomsday");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const doomsdayEntries = useMemo(
    () => filteredEntries.filter((entry) => entry.inDoomsdayCountdown),
    [filteredEntries],
  );

  useEffect(() => {
    if (viewMode !== "chronological") return;

    const sections = runs
      .map((run) => document.getElementById(run.sectionId))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          const phaseNumber = Number(
            (visible[0].target as HTMLElement).dataset.phaseNumber ?? "0",
          );
          setActivePhase(phaseNumber);
        }
      },
      { rootMargin: "-96px 0px -70% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [runs, viewMode]);

  const selectedEntry = selectedEntryId
    ? timeline.find((entry) => entry.id === selectedEntryId) ?? null
    : null;

  return (
    <div id="top" className="flex w-full flex-1 flex-col px-4 lg:pr-10 lg:pl-[22.5rem]">
      {/* Reloj flotante de Doomsday: aparece al bajar, cuando el reloj de arriba ya no se ve. */}
      <DoomsdayBubble onOpen={openDoomsdayView} />

      {/* Cabecera y controles para mobile/tablet: apilados arriba del contenido, ocultos desde lg. */}
      <div className="flex flex-col lg:hidden">
        <div className="pt-4">
          <DoomsdayTimer variant="inline" onOpen={openDoomsdayView} />
        </div>
        {/* Título y toggles en una fila; el subtítulo va debajo a todo el ancho
            para que el título no se parta en dos líneas. */}
        <header className="py-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h1 className="text-xl font-bold whitespace-nowrap text-zinc-900 dark:text-zinc-50">
              {language === "es" ? "Timeline del UCM" : "MCU Timeline"}
            </h1>
            <div className="flex items-center gap-2">
              <SpoilerToggle />
              <LanguageToggle />
            </div>
          </div>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            {language === "es"
              ? "Orden cronológico narrativo completo, con X-Men (Earth-10005) intercalado"
              : "Complete narrative chronological order, with X-Men (Earth-10005) interleaved"}
          </p>
        </header>

        <ViewModeToggle viewMode={viewMode} onChange={setViewMode} />

        <div className="flex flex-col gap-2 py-3">
          <TypeFilters activeTypes={activeTypes} onToggleType={toggleType} />
          <MoviesOnlyToggle
            moviesOnly={moviesOnly}
            onToggle={() => setMoviesOnly((prev) => !prev)}
            fullWidth
          />
        </div>
      </div>

      {/* Barra de fases de mobile: hija directa del contenedor de toda la página
          (no del bloque de cabecera) para que `sticky` la mantenga arriba
          mientras se recorre el timeline, no solo mientras se ve la cabecera. */}
      {viewMode === "chronological" && <PhaseNav activePhase={activePhase} />}

      {/* Sidebar fija para laptop/desktop: mismos controles, en columna, ocultos hasta lg. */}
      <DesktopSidebar
        viewMode={viewMode}
        onChangeViewMode={setViewMode}
        activePhase={activePhase}
        activeTypes={activeTypes}
        onToggleType={toggleType}
        moviesOnly={moviesOnly}
        onToggleMoviesOnly={() => setMoviesOnly((prev) => !prev)}
        phaseCounts={phaseCounts}
        totalVisible={filteredEntries.length}
      />

      {/* Columna de contenido: en desktop arranca junto al sidebar fijo. Abre con
          una fila de encabezado (vista actual + conteo) que en desktop angosto
          también aloja el timer; así arriba no queda ningún espacio vacío. */}
      <div data-content-column className="mx-auto w-full min-w-0 flex-1 pb-8 lg:max-w-3xl lg:pb-16">
        <div className="hidden items-center justify-between gap-6 border-b border-zinc-200 pt-8 pb-5 lg:flex dark:border-zinc-800">
          <div className="min-w-0">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
              {(() => {
                const option = viewOptions.find((o) => o.mode === viewMode);
                return option ? (language === "es" ? option.es : option.en) : null;
              })()}
            </h2>
            <p className="mt-0.5 text-sm text-zinc-500 dark:text-zinc-400">
              {(() => {
                const option = viewOptions.find((o) => o.mode === viewMode);
                const count = viewMode === "doomsday" ? doomsdayEntries.length : filteredEntries.length;
                const hint = option ? (language === "es" ? option.hintEs : option.hintEn) : "";
                return `${hint} · ${count} ${language === "es" ? "entradas" : "entries"}`;
              })()}
            </p>
          </div>
          <DoomsdayTimer variant="header" onOpen={openDoomsdayView} />
        </div>
        {viewMode === "chronological" && (
          <main className="divide-y divide-zinc-200 dark:divide-zinc-800">
            {runs.map((run) => {
              const phase = phases.find((p) => p.number === run.phaseNumber);
              if (!phase) return null;
              return (
                <PhaseSection
                  key={run.key}
                  sectionId={run.sectionId}
                  phase={phase}
                  entries={run.entries}
                  onOpenEntry={openEntry}
                />
              );
            })}
          </main>
        )}

        {viewMode === "release" && (
          <main>
            <ReleaseOrderList entries={filteredEntries} onOpenEntry={openEntry} />
          </main>
        )}

        {viewMode === "doomsday" && (
          <main>
            <DoomsdayCountdownView
              entries={doomsdayEntries}
              finale={filteredEntries.find((entry) => entry.id === "avengers-doomsday")}
              onOpenEntry={openEntry}
            />
          </main>
        )}
      </div>

      {selectedEntry && <EntryDetailModal entry={selectedEntry} onClose={closeEntry} onOpenEntry={openEntry} />}
    </div>
  );
}

export function TimelineApp() {
  return (
    <LanguageProvider>
      <SpoilerProvider>
        <TimelineContent />
      </SpoilerProvider>
    </LanguageProvider>
  );
}
