"use client";

import Image from "next/image";
import type { TimelineEntry } from "@/types/timeline";
import { useLanguage } from "@/lib/language-context";
import { phaseColors } from "@/lib/phase-colors";
import { getPosterUrl, getReleaseYear } from "@/lib/tmdb";
import { getRatings } from "@/lib/ratings";
import { getProviders } from "@/lib/providers";
import { splitEpisodeTitle } from "@/lib/episode-groups";
import { RatingsRow, ProvidersBlock } from "@/components/RatingsAndProviders";

interface SeasonGroupCardProps {
  /** Partes consecutivas de una misma temporada, en el orden en que se muestran. */
  entries: TimelineEntry[];
  onOpen: (id: string) => void;
  /**
   * Solo cambia la frase de la tarjeta. El detalle de cada parte (fecha,
   * justificación) vive en su modal, para que la lista quede corta.
   */
  mode: "release" | "chronological";
}

export function SeasonGroupCard({ entries, onOpen, mode }: SeasonGroupCardProps) {
  const { language } = useLanguage();
  const es = language === "es";
  const first = entries[0];
  const last = entries[entries.length - 1];
  const colors = phaseColors[first.phase];
  const posterUrl = getPosterUrl(first.id, "w342");
  const releaseYear = getReleaseYear(first.id);
  const ratings = getRatings(first.id);
  const providers = getProviders(first.id);

  const titleOf = (entry: TimelineEntry) => (es ? entry.titleEs : entry.titleEn);
  const episodesOf = (entry: TimelineEntry) => splitEpisodeTitle(titleOf(entry))?.episodes ?? "";
  const dateOf = (entry: TimelineEntry) => (es ? entry.dateLabelEs : entry.dateLabelEn);
  const title = splitEpisodeTitle(titleOf(first))?.base ?? titleOf(first);
  const dateLabel =
    dateOf(first) === dateOf(last) ? dateOf(first) : `${dateOf(first)} ${es ? "a" : "to"} ${dateOf(last)}`;

  const openPart = (event: React.MouseEvent, id: string) => {
    event.stopPropagation();
    onOpen(id);
  };

  return (
    <article
      onClick={() => onOpen(first.id)}
      role="button"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.target !== event.currentTarget) return;
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onOpen(first.id);
        }
      }}
      className={`flex cursor-pointer gap-4 rounded-lg border-l-4 bg-zinc-50 p-4 transition-shadow duration-200 hover:shadow-md lg:gap-5 lg:p-5 dark:bg-zinc-900 ${colors.accentBorder}`}
    >
      <div className="relative h-36 w-24 shrink-0 overflow-hidden rounded bg-zinc-200 lg:h-44 lg:w-28 dark:bg-zinc-800">
        {posterUrl ? (
          <Image src={posterUrl} alt={title} fill sizes="(min-width: 1024px) 112px, 96px" className="object-cover" />
        ) : (
          <div className="flex h-full items-center justify-center text-center text-xs text-zinc-500 dark:text-zinc-400">
            {title}
          </div>
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-base font-semibold text-zinc-900 lg:text-lg dark:text-zinc-50">{title}</h3>
          <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${colors.badgeBg} ${colors.badgeText}`}>
            {es ? "Serie" : "TV show"}
          </span>
          <span className="rounded-full bg-zinc-200 px-2 py-0.5 text-xs font-medium text-zinc-700 dark:bg-zinc-700 dark:text-zinc-200">
            {entries.length} {es ? "partes" : "parts"}
          </span>
        </div>

        <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
          {dateLabel}
          {releaseYear !== null && (
            <span className="ml-1.5 font-normal text-zinc-400 dark:text-zinc-500">
              ({es ? "estreno" : "release"}: {releaseYear})
            </span>
          )}
        </p>
        <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
          {mode === "release"
            ? es
              ? `En el orden cronológico esta temporada se ve en ${entries.length} partes, intercaladas con otras entregas. Toca una para ver dónde cae.`
              : `In chronological order this season is watched in ${entries.length} parts, interleaved with other entries. Tap one to see where it falls.`
            : es
              ? `Estas ${entries.length} partes se ven seguidas. Toca una para ver su detalle.`
              : `These ${entries.length} parts are watched back to back. Tap one for its details.`}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {entries.map((entry) => (
            <button
              key={entry.id}
              type="button"
              onClick={(event) => openPart(event, entry.id)}
              className="rounded-full border border-zinc-300 bg-white px-2.5 py-0.5 text-xs font-medium tabular-nums text-zinc-700 transition-colors hover:border-zinc-400 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700"
            >
              Ep. {episodesOf(entry)}
            </button>
          ))}
        </div>

        <RatingsRow ratings={ratings} />
        <ProvidersBlock providers={providers} sameLabel={es ? "Disponible en" : "Available on"} />
      </div>
    </article>
  );
}
