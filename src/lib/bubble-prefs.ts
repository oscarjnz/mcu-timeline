"use client";

import { useSyncExternalStore } from "react";

/**
 * Preferencias del reloj flotante de Doomsday (la "burbuja" que sigue al
 * usuario al bajar). Viven en localStorage y se comparten entre el reloj fijo
 * de arriba (que tiene el interruptor para activarla o quitarla) y la burbuja.
 */
export interface BubblePrefs {
  /** El usuario la quitó con la ×; se vuelve a activar desde el reloj de arriba. */
  hidden: boolean;
  /** Burbuja redonda chica en vez de la tarjeta. null = decidir según el espacio libre. */
  minimized: boolean | null;
  /** Borde al que quedó pegada. */
  side: "left" | "right";
  /** Altura relativa dentro del área permitida (0 = arriba, 1 = abajo). */
  yRatio: number;
  /** Ya vio la ayuda de "arrástralo / quítalo". */
  hintSeen: boolean;
}

const KEY = "mcu-doomsday-bubble";
const DEFAULTS: BubblePrefs = { hidden: false, minimized: null, side: "right", yRatio: 1, hintSeen: false };

let current: BubblePrefs = DEFAULTS;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) current = { ...DEFAULTS, ...JSON.parse(raw) };
  } catch {
    current = DEFAULTS;
  }
}

export function setBubblePrefs(patch: Partial<BubblePrefs>) {
  load();
  current = { ...current, ...patch };
  try {
    window.localStorage.setItem(KEY, JSON.stringify(current));
  } catch {
    // Modo privado o almacenamiento lleno: la preferencia dura solo esta visita.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot() {
  load();
  return current;
}

const getServerSnapshot = () => DEFAULTS;

export function useBubblePrefs(): BubblePrefs {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
