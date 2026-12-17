"use client";

import { Fragment } from "react";
import type { Phase, TimelineEntry } from "@/types/timeline";
import { useLanguage } from "@/lib/language-context";
import { phaseColors } from "@/lib/phase-colors";
import { TimelineEntryCard } from "@/components/TimelineEntryCard";
import { DisplacedSceneCard } from "@/components/DisplacedSceneCard";
import { displacedScenes } from "@/data/versions";
import { SeasonGroupCard } from "@/components/SeasonGroupCard";
import { groupSeasonParts } from "@/lib/episode-groups";

interface PhaseSectionProps {
  phase: Phase;
  entries: TimelineEntry[];
  onOpenEntry: (id: string) => void;
  /** DOM id for this section. Only the first run of a given phase should use `phase-{number}`, so PhaseNav's anchors keep working when a phase is split into several runs. */
  sectionId: string;
}

export function PhaseSection({ phase, entries, onOpenEntry, sectionId }: PhaseSectionProps) {
  const { language } = useLanguage();
  const colors = phaseColors[phase.number];

  return (
    <section id={sectionId} data-phase-number={phase.number} className="scroll-mt-20 py-8">
      <header className="mb-4">
        <h2 className={`text-2xl font-bold ${colors.accentText}`}>
          {phase.number === 0
            ? language === "es"
              ? phase.nameEs
              : phase.nameEn
            : language === "es"
              ? `Fase ${phase.number}: ${phase.nameEs}`
              : `Phase ${phase.number}: ${phase.nameEn}`}
        </h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          {language === "es" ? phase.subtitleEs : phase.subtitleEn}
        </p>
      </header>

      {entries.length === 0 ? (
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          {language === "es"
            ? "No hay entradas para los filtros seleccionados."
            : "No entries match the selected filters."}
        </p>
      ) : (
        <div className="flex flex-col gap-4">
          {groupSeasonParts(entries, (entry) => entry).map((group) => {
            const shown = group.kind === "single" ? [group.item] : group.items;
            return (
              <Fragment key={shown[0].id}>
                {group.kind === "single" ? (
                  <TimelineEntryCard entry={group.item} onOpen={onOpenEntry} />
                ) : (
                  <SeasonGroupCard entries={group.items} onOpen={onOpenEntry} mode="chronological" />
                )}
                {displacedScenes
                  .filter((scene) => shown.some((entry) => entry.id === scene.afterEntryId))
                  .map((scene) => (
                    <DisplacedSceneCard
                      key={`${scene.sourceEntryId}-${scene.textEn.slice(0, 24)}`}
                      scene={scene}
                      onOpenEntry={onOpenEntry}
                    />
                  ))}
              </Fragment>
            );
          })}
        </div>
      )}
    </section>
  );
}
