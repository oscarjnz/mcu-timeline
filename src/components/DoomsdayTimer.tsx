"use client";

import { useLanguage } from "@/lib/language-context";
import { DOOMSDAY_RELEASE, SECRET_WARS_LABEL } from "@/lib/release-status";
import { describeReleaseMoment, useCountdown, type Remaining } from "@/lib/use-countdown";
import { setBubblePrefs, useBubblePrefs } from "@/lib/bubble-prefs";

// Reloj fijo de arriba. Antes del estreno de Avengers: Doomsday cuenta hacia
// esa película, sincronizado con el "Doomsday Clock" oficial de Marvel (cero a
// la medianoche de Nueva York del 18-dic-2026, ver release-status.ts). Desde
// ese instante muestra "Ya en cines" y el mismo reloj pasa a contar hacia
// Avengers: Secret Wars. Al bajar, lo reemplaza la burbuja flotante
// (DoomsdayBubble), que se puede mover o quitar; el interruptor de abajo de
// este reloj la vuelve a activar.

const pad = (n: number) => String(n).padStart(2, "0");

export function TimerDigits({
  remaining,
  size,
}: {
  remaining: Remaining | null;
  size: "lg" | "md" | "sm";
}) {
  const { language } = useLanguage();
  const units = [
    { value: remaining?.days, es: "días", en: "days" },
    { value: remaining?.hours, es: "hrs", en: "hrs" },
    { value: remaining?.minutes, es: "min", en: "min" },
    { value: remaining?.seconds, es: "seg", en: "sec" },
  ];
  const number =
    size === "lg" ? "text-2xl" : size === "md" ? "text-xl" : "text-[15px]";
  const colon = size === "sm" ? "pb-2.5 text-xs" : "pb-3 text-base";
  return (
    <div className={`flex items-end ${size === "sm" ? "gap-1" : "gap-1.5"}`} aria-hidden="true">
      {units.map((unit, index) => (
        <div key={unit.en} className={`flex items-end ${size === "sm" ? "gap-1" : "gap-1.5"}`}>
          {index > 0 && <span className={`font-mono text-zinc-600 ${colon}`}>:</span>}
          <div className="flex flex-col items-center">
            <span className={`font-mono leading-none font-bold tabular-nums ${number}`}>
              {unit.value === undefined ? "--" : pad(unit.value)}
            </span>
            <span
              className={`mt-0.5 tracking-wider text-zinc-500 uppercase ${size === "sm" ? "text-[8px]" : "text-[9px]"}`}
            >
              {language === "es" ? unit.es : unit.en}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

/** Texto para lectores de pantalla (los dígitos van con aria-hidden). */
export function remainingLabel(remaining: Remaining | null, language: "es" | "en") {
  if (!remaining) return "";
  const target = remaining.doomsdayOut ? "Avengers: Secret Wars" : "Avengers: Doomsday";
  return language === "es"
    ? `Faltan ${remaining.days} días, ${remaining.hours} horas y ${remaining.minutes} minutos para ${target}`
    : `${remaining.days} days, ${remaining.hours} hours and ${remaining.minutes} minutes until ${target}`;
}

export function StatusPill({ out, compact = false }: { out: boolean; compact?: boolean }) {
  const { language } = useLanguage();
  const text = out
    ? language === "es"
      ? "Ya en cines"
      : "Now in theaters"
    : compact
      ? language === "es"
        ? "Estreno"
        : "Premiere"
      : language === "es"
        ? "Estreno en cines"
        : "In theaters";
  return (
    <span
      className={`flex items-center gap-1 text-[10px] whitespace-nowrap ${out ? "font-semibold text-emerald-300" : "text-zinc-400"}`}
    >
      <span className={`h-1.5 w-1.5 animate-pulse rounded-full ${out ? "bg-emerald-400" : "bg-red-500"}`} />
      {text}
    </span>
  );
}

interface DoomsdayTimerProps {
  onOpen: () => void;
  /**
   * "header": dentro de la fila de encabezado de la columna de contenido
   *   (desde lg).
   * "inline": arriba del header en mobile, a todo el ancho.
   * Nunca reservar espacio vacío (padding fijo) para un timer flotante: eso
   * dejaba un hueco grande arriba del contenido. Lo que flota es la burbuja,
   * que solo aparece cuando este reloj ya salió de la pantalla.
   */
  variant: "header" | "inline";
}

export function DoomsdayTimer({ onOpen, variant }: DoomsdayTimerProps) {
  const { language } = useLanguage();
  const remaining = useCountdown();
  const prefs = useBubblePrefs();

  // Antes de montar (SSR) se asume que todavía no se estrenó: los dígitos
  // salen en "--" y el pie en blanco hasta tener la hora del visitante.
  const out = remaining?.doomsdayOut ?? false;
  const moment = remaining && !out ? describeReleaseMoment(DOOMSDAY_RELEASE, language) : null;

  const wrapper = variant === "header" ? "relative hidden w-[20rem] shrink-0 lg:block" : "relative lg:hidden";

  return (
    <div className={wrapper} data-doomsday-anchor>
      <button
        type="button"
        onClick={onOpen}
        title={
          language === "es"
            ? "Ver la lista Countdown to Doomsday"
            : "Open the Countdown to Doomsday watchlist"
        }
        className="group relative w-full overflow-hidden rounded-xl border border-emerald-900/60 bg-zinc-950 px-3.5 py-2.5 text-left text-zinc-100 shadow-lg shadow-black/20 ring-1 ring-white/5 transition-transform duration-150 ease-out active:scale-[0.98]"
      >
        {/* Brillo verde tenue, guiño a la armadura de Doom. */}
        <span className="pointer-events-none absolute -top-8 -right-6 h-20 w-20 rounded-full bg-emerald-500/20 blur-2xl" />

        <span className="sr-only">{remainingLabel(remaining, language)}</span>

        <div className="relative flex items-center justify-between gap-3">
          <span className="font-mono text-[10px] font-semibold tracking-[0.2em] text-emerald-400 uppercase">
            Avengers: Doomsday
          </span>
          <StatusPill out={out} />
        </div>

        {/* A la derecha de los dígitos queda el lugar del interruptor (hermano absoluto, abajo). */}
        <div className="relative mt-1.5 pr-24">
          <TimerDigits remaining={remaining} size={variant === "header" ? "lg" : "md"} />
        </div>

        {/* Pie: hora oficial (y la del visitante si es otra), o hacia qué cuenta ahora. */}
        <div className="relative mt-2 min-h-[14px] border-t border-white/5 pt-1.5 text-[10px] leading-snug tracking-wide text-zinc-400">
          {out ? (
            remaining?.done ? (
              language === "es" ? (
                "Avengers: Secret Wars ya está en cines"
              ) : (
                "Avengers: Secret Wars is now in theaters"
              )
            ) : language === "es" ? (
              `Ahora cuenta para Avengers: Secret Wars · ${SECRET_WARS_LABEL.es}`
            ) : (
              `Now counting to Avengers: Secret Wars · ${SECRET_WARS_LABEL.en}`
            )
          ) : moment ? (
            <>
              <span className="text-zinc-200">{moment.official}</span>
              <span> · {moment.officialZone}</span>
              {moment.local && (
                <span className="block text-zinc-500">
                  {language === "es" ? "En tu zona horaria: " : "Your time zone: "}
                  {moment.local}
                </span>
              )}
            </>
          ) : null}
        </div>
      </button>

      {/* Interruptor del reloj flotante, dentro de la tarjeta junto a los dígitos:
          deja claro que la burbuja se puede quitar (o volver a poner). Es un
          botón hermano posicionado encima, no anidado en el botón principal. */}
      <button
        type="button"
        role="switch"
        aria-checked={!prefs.hidden}
        aria-label={language === "es" ? "Reloj flotante al bajar" : "Floating clock when scrolling"}
        title={
          prefs.hidden
            ? language === "es"
              ? "Activar el reloj flotante que te sigue al bajar"
              : "Turn on the floating clock that follows you down"
            : language === "es"
              ? "Quitar el reloj flotante que te sigue al bajar"
              : "Turn off the floating clock that follows you down"
        }
        onClick={() => setBubblePrefs({ hidden: !prefs.hidden })}
        className={`absolute right-2.5 flex flex-col items-end gap-1 rounded-md px-1 py-0.5 text-[9px] tracking-wider text-zinc-400 uppercase transition-colors hover:text-zinc-100 ${
          variant === "header" ? "top-[2.05rem]" : "top-[1.9rem]"
        }`}
      >
        {language === "es" ? "Flotante" : "Floating"}
        <span
          className={`relative h-4 w-7 rounded-full transition-colors duration-150 ${prefs.hidden ? "bg-zinc-700" : "bg-emerald-600"}`}
        >
          <span
            className={`absolute top-0.5 left-0.5 h-3 w-3 rounded-full bg-white shadow transition-transform duration-150 ease-out ${prefs.hidden ? "" : "translate-x-3"}`}
          />
        </span>
      </button>
    </div>
  );
}
