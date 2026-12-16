import type { Language } from "@/lib/language-context";

/**
 * Formatea una fecha YYYY-MM-DD como "25 sept 2026" / "Sep 25, 2026".
 * Se fija la zona UTC para que servidor y cliente den el mismo texto.
 */
export function formatVersionDate(date: string, language: Language): string {
  const [year, month, day] = date.split("-").map(Number);
  return new Intl.DateTimeFormat(language === "es" ? "es-ES" : "en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, day)));
}
