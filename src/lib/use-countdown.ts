"use client";

import { useEffect, useState } from "react";
import { DOOMSDAY_RELEASE, SECRET_WARS_RELEASE } from "@/lib/release-status";

export interface Remaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  /** true cuando Doomsday ya se estrenó y el reloj cuenta hacia Secret Wars. */
  doomsdayOut: boolean;
  /** true cuando también llegó Secret Wars. */
  done: boolean;
}

export function getRemaining(now: number): Remaining {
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

/**
 * Cuenta regresiva que se actualiza cada segundo. Devuelve null hasta montar
 * en cliente: la hora del servidor no coincide con la del visitante y
 * renderizar la cuenta en SSR causaría un hydration mismatch.
 */
export function useCountdown(): Remaining | null {
  const [remaining, setRemaining] = useState<Remaining | null>(null);
  useEffect(() => {
    const tick = () => setRemaining(getRemaining(Date.now()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);
  return remaining;
}

/**
 * true desde el instante `date` (comprobado solo en cliente; en SSR y en el
 * primer render devuelve null). Programa un timeout para cambiar en vivo en
 * el momento exacto, sin recargar la página.
 */
export function useReleased(date: Date | undefined): boolean | null {
  const [released, setReleased] = useState<boolean | null>(null);
  useEffect(() => {
    if (!date) return;
    const check = () => setReleased(Date.now() >= date.getTime());
    check();
    const wait = date.getTime() - Date.now();
    // setTimeout no acepta más de ~24.8 días; más allá no hace falta.
    if (wait > 0 && wait < 2_000_000_000) {
      const id = window.setTimeout(check, wait + 50);
      return () => window.clearTimeout(id);
    }
  }, [date]);
  return date ? released : false;
}

const OFFICIAL_TZ = "America/New_York";

function format(date: Date, language: "es" | "en", timeZone?: string, withDay = true) {
  return new Intl.DateTimeFormat(language === "es" ? "es-DO" : "en-US", {
    ...(withDay ? { weekday: "short", day: "numeric", month: "short" } : {}),
    hour: "numeric",
    minute: "2-digit",
    timeZone,
  }).format(date);
}

/**
 * Hora oficial del estreno (Nueva York) y, si el visitante está en otra zona
 * horaria con otra hora, la misma hora convertida a la suya. Solo llamar en
 * cliente (usa la zona horaria del navegador).
 */
export function describeReleaseMoment(date: Date, language: "es" | "en") {
  // Solo la primera letra en mayúscula ("Vie, 18 dic"), nunca cada palabra.
  const raw = format(date, language, OFFICIAL_TZ);
  const local = format(date, language);
  return {
    official: raw.replace(/^./, (c) => c.toUpperCase()),
    officialZone: language === "es" ? "hora de Nueva York" : "New York time",
    /** null si coincide con la oficial (el visitante está en la hora del este). */
    local: local === raw ? null : local,
  };
}
