"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/lib/language-context";
import { DOOMSDAY_RELEASE, SECRET_WARS_RELEASE, SECRET_WARS_LABEL } from "@/lib/release-status";

// Antes del estreno de Avengers: Doomsday el reloj contaba hacia esa película
// (igual que el reloj de sus teasers). Desde el estreno (16 de diciembre de
// 2026, ver release-status.ts) muestra "Ya en cines" y el mismo reloj pasa a
// contar hacia Avengers: Secret Wars. Cada visitante ve su propia medianoche.

interface Remaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  /** true cuando Doomsday ya se estrenó y el reloj cuenta hacia Secret Wars. */
  doomsdayOut: boolean;
  /** true cuando también llegó Secret Wars. */
  done: boolean;
}

function getRemaining(now: number): Remaining {
  const doomsdayOut = now >= DOOMSDAY_RELEASE.getTime();
  const target = doomsdayOut ? SECRET_WARS_RELEASE : DOOMSDAY_RELEASE;
  const diff = Math.max(0, target.getTime() - now);
  const totalSeconds = Math.floor(diff / 1000);
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    doomsdayOut,
    done: doomsdayOut && diff === 0,
  };
}

const pad = (n: number) => String(n).padStart(2, "0");

interface DoomsdayTimerProps {
  onOpen: () => void;
  /**
   * "floating": fijo en la esquina superior derecha, solo en pantallas anchas
   *   (>= 1880px, breakpoint `3xl`) donde queda espacio libre a la derecha de la columna de contenido.
   * "header": dentro de la fila de encabezado de la columna de contenido, para
   *   desktop angosto (lg a 1879px), donde flotando taparia las tarjetas.
   * "inline": arriba del header en mobile, a todo el ancho.
   * Nunca reservar espacio vacio (padding fijo) para que el timer flotante no
   * tape nada: eso dejaba un hueco grande arriba del contenido.
   */
  variant: "floating" | "header" | "inline";
}

export function DoomsdayTimer({ onOpen, variant }: DoomsdayTimerProps) {
  const { language } = useLanguage();
  // null hasta montar en cliente: la hora del servidor no coincide con la del
  // visitante y renderizar la cuenta en SSR causaria un hydration mismatch.
  const [remaining, setRemaining] = useState<Remaining | null>(null);

  useEffect(() => {
    const tick = () => setRemaining(getRemaining(Date.now()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const units = [
    { value: remaining?.days, es: "días", en: "days", wide: true },
    { value: remaining?.hours, es: "hrs", en: "hrs" },
    { value: remaining?.minutes, es: "min", en: "min" },
    { value: remaining?.seconds, es: "seg", en: "sec" },
  ];

  // Antes de montar (SSR) se asume que ya se estrenó: es el caso desde el
  // 16-dic-2026 y evita mostrar "Estreno en cines" un instante.
  const out = remaining ? remaining.doomsdayOut : true;
  const label = out
    ? language === "es"
      ? "Ya en cines"
      : "Now in theaters"
    : language === "es"
      ? "Estreno en cines · 16 dic 2026"
      : "In theaters · Dec 16, 2026";

  const footer = remaining?.done
    ? language === "es"
      ? "Avengers: Secret Wars ya está en cines"
      : "Avengers: Secret Wars is now in theaters"
    : language === "es"
      ? `Para Avengers: Secret Wars · ${SECRET_WARS_LABEL.es}`
      : `Until Avengers: Secret Wars · ${SECRET_WARS_LABEL.en}`;

  const wrapper =
    variant === "floating"
      ? "fixed top-4 right-4 z-40 hidden 3xl:block"
      : variant === "header"
        ? "hidden shrink-0 lg:block 3xl:hidden"
        : "lg:hidden";

  return (
    <div className={wrapper}>
      <button
        type="button"
        onClick={onOpen}
        title={
          language === "es"
            ? "Ver la lista Countdown to Doomsday"
            : "Open the Countdown to Doomsday watchlist"
        }
        className={`group relative overflow-hidden rounded-xl border border-emerald-900/60 bg-zinc-950/90 text-left text-zinc-100 shadow-lg shadow-black/30 ring-1 ring-white/5 backdrop-blur-md transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.98] ${
          variant === "inline" ? "w-full px-3 py-2" : "px-3.5 py-2.5"
        }`}
      >
        {/* Brillo verde tenue, guiño a la armadura de Doom. */}
        <span className="pointer-events-none absolute -top-8 -right-6 h-20 w-20 rounded-full bg-emerald-500/20 blur-2xl transition-opacity group-hover:opacity-100" />

        <div className="relative flex items-center justify-between gap-3">
          <span className="font-mono text-[10px] font-semibold tracking-[0.2em] text-emerald-400 uppercase">
            Avengers: Doomsday
          </span>
          <span
            className={`flex items-center gap-1 text-[10px] ${out ? "font-semibold text-emerald-300" : "text-zinc-400"}`}
          >
            <span
              className={`h-1.5 w-1.5 animate-pulse rounded-full ${out ? "bg-emerald-400" : "bg-red-500"}`}
            />
            {label}
          </span>
        </div>

        <div className="relative mt-1.5 flex items-end gap-1.5" aria-live="off">
          {units.map((unit, index) => (
            <div key={unit.en} className="flex items-end gap-1.5">
              {index > 0 && (
                <span className="pb-3 font-mono text-base text-zinc-600">:</span>
              )}
              <div className="flex flex-col items-center">
                <span
                  className={`font-mono text-xl leading-none font-bold tabular-nums ${
                    variant === "inline" ? "" : "lg:text-2xl"
                  }`}
                >
                  {unit.value === undefined
                    ? "--"
                    : unit.wide
                      ? String(unit.value).padStart(2, "0")
                      : pad(unit.value)}
                </span>
                <span className="mt-0.5 text-[9px] tracking-wider text-zinc-500 uppercase">
                  {language === "es" ? unit.es : unit.en}
                </span>
              </div>
            </div>
          ))}
        </div>

        {out && (
          <p className="relative mt-1 text-[10px] tracking-wide text-zinc-400">{footer}</p>
        )}
      </button>
    </div>
  );
}
