"use client";

import { useLanguage } from "@/lib/language-context";

export type ViewMode = "chronological" | "release" | "doomsday";

interface ViewModeToggleProps {
  viewMode: ViewMode;
  onChange: (mode: ViewMode) => void;
}

const labels: Record<ViewMode, { es: string; en: string }> = {
  chronological: { es: "Cronológico", en: "Chronological" },
  release: { es: "Por estreno", en: "Release order" },
  doomsday: { es: "Countdown", en: "Countdown" },
};

const order: ViewMode[] = ["chronological", "release", "doomsday"];

export function ViewModeToggle({ viewMode, onChange }: ViewModeToggleProps) {
  const { language } = useLanguage();

  return (
    <div
      role="tablist"
      aria-label={language === "es" ? "Vista del timeline" : "Timeline view"}
      className="grid grid-cols-3 gap-1 rounded-full border border-zinc-300 p-1 dark:border-zinc-700"
    >
      {order.map((mode) => {
        const active = mode === viewMode;
        return (
          <button
            key={mode}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(mode)}
            title={mode === "doomsday" ? "Countdown to Doomsday" : undefined}
            className={`truncate rounded-full px-2 py-1.5 text-sm font-medium transition-colors duration-150 ${
              active
                ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                : "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800"
            }`}
          >
            {language === "es" ? labels[mode].es : labels[mode].en}
          </button>
        );
      })}
    </div>
  );
}
