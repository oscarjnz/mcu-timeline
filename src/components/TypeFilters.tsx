"use client";

import type { EntryType } from "@/types/timeline";
import { useLanguage } from "@/lib/language-context";

const typeLabels: Record<EntryType, { es: string; en: string }> = {
  movie: { es: "Películas", en: "Movies" },
  tv: { es: "Series", en: "TV shows" },
  "one-shot": { es: "One-shots", en: "One-shots" },
  special: { es: "Especiales", en: "Specials" },
};

const allTypes: EntryType[] = ["movie", "tv", "one-shot", "special"];

interface TypeFiltersProps {
  activeTypes: Set<EntryType>;
  onToggleType: (type: EntryType) => void;
  /**
   * "row": 4 columnas parejas en una sola fila (mobile).
   * "grid": cuadrícula pareja de 2 columnas (sidebar).
   * Nunca filas que envuelven dejando un botón suelto.
   */
  layout?: "row" | "grid";
}

export function TypeFilters({ activeTypes, onToggleType, layout = "row" }: TypeFiltersProps) {
  const { language } = useLanguage();

  return (
    <div className={layout === "grid" ? "grid grid-cols-2 gap-2" : "grid grid-cols-4 gap-1.5"}>
      {allTypes.map((type) => {
        const active = activeTypes.has(type);
        return (
          <button
            key={type}
            type="button"
            onClick={() => onToggleType(type)}
            aria-pressed={active}
            className={`truncate rounded-full border py-1.5 font-medium transition-colors ${
              layout === "grid" ? "px-3 text-sm" : "px-1.5 text-[13px]"
            } ${
              active
                ? "border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900"
                : "border-zinc-300 text-zinc-600 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-400 dark:hover:bg-zinc-800"
            }`}
          >
            {language === "es" ? typeLabels[type].es : typeLabels[type].en}
          </button>
        );
      })}
    </div>
  );
}
