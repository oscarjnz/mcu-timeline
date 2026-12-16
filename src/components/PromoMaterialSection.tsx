"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import type { PromoKind, PromoVideo } from "@/types/timeline";
import { useLanguage } from "@/lib/language-context";

const kindLabels: Record<PromoKind, { es: string; en: string }> = {
  teaser: { es: "Teaser", en: "Teaser" },
  trailer: { es: "Tráiler", en: "Trailer" },
  "special-look": { es: "Avance especial", en: "Special look" },
  "tv-spot": { es: "Spot de TV", en: "TV spot" },
  clip: { es: "Clip de la película", en: "Film clip" },
  featurette: { es: "Featurette", en: "Featurette" },
  event: { es: "Evento", en: "Event" },
  promo: { es: "Promo", en: "Promo" },
};

const kindStyles: Record<PromoKind, string> = {
  teaser: "bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300",
  trailer: "bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300",
  "special-look": "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300",
  "tv-spot": "bg-violet-100 text-violet-800 dark:bg-violet-950 dark:text-violet-300",
  clip: "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300",
  featurette: "bg-zinc-200 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300",
  event: "bg-zinc-200 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300",
  promo: "bg-zinc-200 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300",
};

type Filter = "all" | "trailers" | "spots" | "extras";

const filterKinds: Record<Exclude<Filter, "all">, PromoKind[]> = {
  trailers: ["trailer", "teaser", "special-look"],
  spots: ["tv-spot", "clip"],
  extras: ["featurette", "event", "promo"],
};

const filterLabels: Record<Filter, { es: string; en: string }> = {
  all: { es: "Todo", en: "All" },
  trailers: { es: "Tráileres", en: "Trailers" },
  spots: { es: "Spots y clips", en: "Spots & clips" },
  extras: { es: "Extras", en: "Extras" },
};

function formatDate(iso: string, language: "es" | "en") {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString(language === "es" ? "es-DO" : "en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

interface PromoMaterialSectionProps {
  videos: PromoVideo[];
}

/**
 * Material promocional de una entrega, cerrado por defecto. No es parte de la
 * obra y algunos videos muestran escenas, así que nada se ve (ni se descargan
 * las miniaturas) hasta que el usuario decide abrirlo.
 */
export function PromoMaterialSection({ videos }: PromoMaterialSectionProps) {
  const { language } = useLanguage();
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState<Filter>("all");
  const [playing, setPlaying] = useState<string | null>(null);

  const counts = useMemo(() => {
    const result: Record<Filter, number> = { all: videos.length, trailers: 0, spots: 0, extras: 0 };
    for (const video of videos) {
      for (const key of ["trailers", "spots", "extras"] as const) {
        if (filterKinds[key].includes(video.kind)) result[key] += 1;
      }
    }
    return result;
  }, [videos]);

  // Más reciente primero: el tráiler final y los spots de la semana del estreno arriba.
  const visible = useMemo(
    () =>
      videos
        .filter((video) => filter === "all" || filterKinds[filter].includes(video.kind))
        .slice()
        .sort((a, b) => b.date.localeCompare(a.date)),
    [videos, filter],
  );

  const trailerCount = videos.filter((v) => v.kind === "trailer").length;
  const teaserCount = videos.filter((v) => v.kind === "teaser").length;

  return (
    <section className="rounded-lg border border-zinc-200 dark:border-zinc-800">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="flex w-full items-center gap-3 rounded-lg p-3 text-left transition-[background-color,transform] duration-150 ease-out hover:bg-zinc-50 active:scale-[0.99] dark:hover:bg-zinc-900"
      >
        <span
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-zinc-900 text-sm text-white dark:bg-zinc-100 dark:text-zinc-900"
        >
          ▶
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-semibold text-zinc-900 dark:text-zinc-50">
            {language === "es" ? "Material promocional" : "Promotional material"}
            <span className="ml-1.5 font-normal text-zinc-500 dark:text-zinc-400">({videos.length})</span>
          </span>
          <span className="block text-xs text-zinc-500 dark:text-zinc-400">
            {language === "es"
              ? `${trailerCount} tráileres, ${teaserCount} teasers, avances especiales, spots y más. Oculto por defecto.`
              : `${trailerCount} trailers, ${teaserCount} teasers, special looks, spots and more. Hidden by default.`}
          </span>
        </span>
        <span
          aria-hidden="true"
          className={`inline-block text-zinc-400 transition-transform duration-200 ease-out ${open ? "rotate-90" : ""}`}
        >
          ›
        </span>
      </button>

      {open && (
        <div className="flex flex-col gap-3 border-t border-zinc-200 p-3 dark:border-zinc-800">
          <p className="rounded-md bg-amber-50 px-3 py-2 text-xs leading-relaxed text-amber-900 dark:bg-amber-950/60 dark:text-amber-200">
            {language === "es"
              ? "Esto es la campaña de marketing, no la película: no cuenta su historia, pero los tráileres, spots y clips sí muestran escenas. Si quieres llegar sin haber visto nada, ciérralo."
              : "This is the marketing campaign, not the film: it does not tell the story, but trailers, spots and clips do show footage. If you want to go in blind, close it."}
          </p>

          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4" role="group" aria-label={language === "es" ? "Filtrar videos" : "Filter videos"}>
            {(Object.keys(filterLabels) as Filter[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                aria-pressed={filter === key}
                className={`rounded-full border px-2.5 py-1 text-xs font-medium transition-[background-color,color,transform] duration-150 ease-out active:scale-[0.97] ${
                  filter === key
                    ? "border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900"
                    : "border-zinc-300 text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
                }`}
              >
                {language === "es" ? filterLabels[key].es : filterLabels[key].en}
                <span className="ml-1 opacity-60">{counts[key]}</span>
              </button>
            ))}
          </div>

          <ul className="flex flex-col gap-2.5">
            {visible.map((video) => {
              const key = `${video.date}-${video.youtubeId ?? video.title}`;
              const isPlaying = playing === key;
              const kind = kindLabels[video.kind];
              return (
                <li
                  key={key}
                  className={`overflow-hidden rounded-lg bg-zinc-50 dark:bg-zinc-900/60 ${
                    isPlaying ? "flex flex-col" : "flex gap-3"
                  }`}
                >
                  {isPlaying && video.youtubeId ? (
                    <div className="aspect-video w-full bg-black">
                      <iframe
                        src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0`}
                        title={video.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="h-full w-full"
                      />
                    </div>
                  ) : video.youtubeId ? (
                    <button
                      type="button"
                      onClick={() => setPlaying(key)}
                      aria-label={`${language === "es" ? "Reproducir" : "Play"}: ${video.title}`}
                      className="group relative aspect-video w-32 shrink-0 overflow-hidden bg-zinc-200 sm:w-40 dark:bg-zinc-800"
                    >
                      <Image
                        src={`https://img.youtube.com/vi/${video.youtubeId}/mqdefault.jpg`}
                        alt=""
                        fill
                        sizes="160px"
                        // La miniatura de un clip ya es una imagen de la escena: va difuminada.
                        className={`object-cover ${video.kind === "clip" ? "scale-110 blur-sm" : ""}`}
                      />
                      <span className="absolute inset-0 flex items-center justify-center bg-black/20 transition-colors duration-150 group-hover:bg-black/40">
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-black/70 text-xs text-white transition-transform duration-150 ease-out group-active:scale-95">
                          ▶
                        </span>
                      </span>
                    </button>
                  ) : (
                    <div className="flex aspect-video w-32 shrink-0 items-center justify-center bg-zinc-200 px-2 text-center text-[10px] leading-tight font-medium text-zinc-500 sm:w-40 dark:bg-zinc-800 dark:text-zinc-400">
                      {language === "es" ? "Sin video oficial en YouTube" : "No official YouTube video"}
                    </div>
                  )}

                  <div className={`min-w-0 flex-1 ${isPlaying ? "p-3" : "py-2 pr-3"}`}>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold ${kindStyles[video.kind]}`}>
                        {language === "es" ? kind.es : kind.en}
                      </span>
                      <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
                        {formatDate(video.date, language)} · {video.channel}
                      </span>
                    </div>
                    <p className="mt-1 line-clamp-2 text-xs font-semibold text-zinc-900 dark:text-zinc-50">{video.title}</p>
                    <p className="mt-0.5 text-xs leading-snug text-zinc-600 dark:text-zinc-400">
                      {language === "es" ? video.noteEs : video.noteEn}
                    </p>
                    {video.url && (
                      <a
                        href={video.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-block text-xs font-medium text-red-600 hover:underline dark:text-red-400"
                      >
                        {language === "es" ? "Ver publicación original" : "View original post"}
                      </a>
                    )}
                    {isPlaying && (
                      <button
                        type="button"
                        onClick={() => setPlaying(null)}
                        className="mt-2 text-xs font-medium text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200"
                      >
                        {language === "es" ? "Cerrar video" : "Close video"}
                      </button>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </section>
  );
}
