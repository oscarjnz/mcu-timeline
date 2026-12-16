"use client";

import type { DisplacedScene } from "@/data/versions";
import { timeline } from "@/data/timeline";
import { useLanguage } from "@/lib/language-context";
import { SpoilerText } from "@/components/SpoilerText";

interface DisplacedSceneCardProps {
  scene: DisplacedScene;
  onOpenEntry: (id: string) => void;
}

/**
 * Escena que se estrenó dentro de la versión de otra película, pero que en la
 * historia ocurre en este punto del timeline (ej. la escena de Banner de
 * Avengers Endgame: Encore, que pasa después de Spider-Man: Brand New Day).
 */
export function DisplacedSceneCard({ scene, onOpenEntry }: DisplacedSceneCardProps) {
  const { language } = useLanguage();
  const es = language === "es";
  const source = timeline.find((entry) => entry.id === scene.sourceEntryId);
  const sourceTitle = source ? (es ? source.titleEs : source.titleEn) : "";

  return (
    <aside className="relative ml-6 rounded-lg border-2 border-dashed border-red-300 bg-red-50/60 p-4 lg:ml-10 dark:border-red-900 dark:bg-red-950/20">
      <span
        aria-hidden
        className="absolute -left-5 top-5 text-lg leading-none text-red-400 lg:-left-7 dark:text-red-700"
      >
        ↳
      </span>
      <p className="text-xs font-semibold uppercase tracking-wide text-red-700 dark:text-red-400">
        {es ? "Escena fuera de lugar" : "Out-of-place scene"} · {es ? scene.versionNameEs : scene.versionNameEn}
      </p>
      <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
        {es
          ? `Se estrenó dentro de ${sourceTitle}, pero en la historia ocurre aquí.`
          : `It premiered inside ${sourceTitle}, but in the story it happens here.`}
      </p>
      <SpoilerText
        text={es ? scene.textEs : scene.textEn}
        isSpoiler
        className="mt-2 text-sm leading-relaxed text-zinc-800 dark:text-zinc-200"
      />
      {(scene.noteEs || scene.noteEn) && (
        <p className="mt-1.5 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
          {es ? scene.noteEs : scene.noteEn}
        </p>
      )}
      <button
        type="button"
        onClick={() => onOpenEntry(scene.sourceEntryId)}
        className="mt-2 text-sm font-medium text-red-600 underline underline-offset-2 transition-transform duration-150 ease-out hover:text-red-700 active:scale-[0.97] dark:text-red-400"
      >
        {es ? `Ver las versiones de ${sourceTitle}` : `See the versions of ${sourceTitle}`}
      </button>
    </aside>
  );
}
