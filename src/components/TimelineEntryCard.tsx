"use client";

import Image from "next/image";
import type { TimelineEntry } from "@/types/timeline";
import { useLanguage } from "@/lib/language-context";
import { phaseColors } from "@/lib/phase-colors";
import { getPosterUrl, getReleaseYear } from "@/lib/tmdb";
import { getRatings } from "@/lib/ratings";
import { getProviders } from "@/lib/providers";
import { RatingsRow, ProvidersBlock } from "@/components/RatingsAndProviders";
import { SpoilerText } from "@/components/SpoilerText";
import { NOW_IN_THEATERS } from "@/lib/release-status";
import { filmVersions, getDefinitiveVersion, versionCrossRefs } from "@/data/versions";

const typeLabels: Record<TimelineEntry["type"], { es: string; en: string }> = {
  movie: { es: "Película", en: "Movie" },
  tv: { es: "Serie", en: "TV show" },
  "one-shot": { es: "One-shot", en: "One-shot" },
  special: { es: "Especial", en: "Special" },
};

interface TimelineEntryCardProps {
  entry: TimelineEntry;
  onOpen: (id: string) => void;
}

export function TimelineEntryCard({ entry, onOpen }: TimelineEntryCardProps) {
  const { language } = useLanguage();
  const colors = phaseColors[entry.phase];
  const posterUrl = getPosterUrl(entry.id, "w342");
  const releaseYear = getReleaseYear(entry.id);
  const ratings = getRatings(entry.id);
  const providers = getProviders(entry.id);

  const title = language === "es" ? entry.titleEs : entry.titleEn;
  const dateLabel = language === "es" ? entry.dateLabelEs : entry.dateLabelEn;
  const justification = language === "es" ? entry.justificationEs : entry.justificationEn;

  const versions = filmVersions[entry.id];
  const definitive = getDefinitiveVersion(entry.id);
  const versionInfo = versions
    ? {
        count: versions.versions.length,
        // Solo se nombra la recomendada cuando no es la de cines.
        definitiveName:
          definitive && definitive.kind !== "theatrical"
            ? (language === "es" ? definitive.shortNameEs : definitive.shortNameEn) ??
              (language === "es" ? definitive.nameEs : definitive.nameEn)
            : null,
      }
    : null;
  const crossRef = versionCrossRefs[entry.id];

  return (
    <article
      onClick={() => onOpen(entry.id)}
      role="button"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onOpen(entry.id);
        }
      }}
      className={`flex cursor-pointer gap-4 rounded-lg border-l-4 bg-zinc-50 p-4 transition-shadow duration-200 hover:shadow-md lg:gap-5 lg:p-5 dark:bg-zinc-900 ${colors.accentBorder}`}
    >
      <div className="relative h-36 w-24 shrink-0 overflow-hidden rounded bg-zinc-200 lg:h-44 lg:w-28 dark:bg-zinc-800">
        {posterUrl ? (
          <Image
            src={posterUrl}
            alt={title}
            fill
            sizes="(min-width: 1024px) 112px, 96px"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-center text-xs text-zinc-500 dark:text-zinc-400">
            {title}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-1.5">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-base font-semibold text-zinc-900 lg:text-lg dark:text-zinc-50">{title}</h3>
          <span
            className={`rounded-full px-2 py-0.5 text-xs font-medium ${colors.badgeBg} ${colors.badgeText}`}
          >
            {language === "es" ? typeLabels[entry.type].es : typeLabels[entry.type].en}
          </span>
          {NOW_IN_THEATERS.has(entry.id) && (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
              {language === "es" ? "En cines" : "In theaters"}
            </span>
          )}
          {entry.outsideTime && (
            <span className="rounded-full bg-zinc-200 px-2 py-0.5 text-xs font-medium text-zinc-700 dark:bg-zinc-700 dark:text-zinc-200">
              {language === "es" ? "Fuera del tiempo" : "Outside of time"}
            </span>
          )}
          {versionInfo && (
            <span
              className="inline-flex items-center gap-1 rounded-full border border-red-200 bg-red-50 px-2 py-0.5 text-xs font-medium text-red-700 dark:border-red-900 dark:bg-red-950/60 dark:text-red-300"
              title={language === "es" ? "Esta película tiene varias versiones" : "This film has several versions"}
            >
              <span aria-hidden>▣</span>
              {versionInfo.count} {language === "es" ? "versiones" : "versions"}
              {versionInfo.definitiveName && (
                <span className="font-semibold">
                  {" · ★ "}
                  {versionInfo.definitiveName}
                </span>
              )}
            </span>
          )}
          {crossRef && (
            <span className="rounded-full border border-red-200 bg-red-50 px-2 py-0.5 text-xs font-medium text-red-700 dark:border-red-900 dark:bg-red-950/60 dark:text-red-300">
              {language === "es" ? "Parte de una versión extendida" : "Part of an extended cut"}
            </span>
          )}
          {entry.earthVariant && (
            <span className="rounded-full bg-zinc-200 px-2 py-0.5 text-xs font-medium text-zinc-700 dark:bg-zinc-700 dark:text-zinc-200">
              {entry.earthVariant}
            </span>
          )}
        </div>
        <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
          {dateLabel}
          {releaseYear !== null && (
            <span className="ml-1.5 font-normal text-zinc-400 dark:text-zinc-500">
              ({language === "es" ? "estreno" : "release"}: {releaseYear})
            </span>
          )}
        </p>
        <SpoilerText
          text={justification}
          isSpoiler={entry.hasFutureSpoilers}
          className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300"
        />

        <RatingsRow ratings={ratings} />
        <ProvidersBlock providers={providers} sameLabel={language === "es" ? "Disponible en" : "Available on"} />
      </div>
    </article>
  );
}
