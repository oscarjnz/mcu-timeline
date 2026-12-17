"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useLanguage } from "@/lib/language-context";
import { useCountdown } from "@/lib/use-countdown";
import { setBubblePrefs, useBubblePrefs } from "@/lib/bubble-prefs";
import { StatusPill, TimerDigits, remainingLabel } from "@/components/DoomsdayTimer";

// Reloj flotante de Doomsday, estilo burbuja de chat. Aparece solo cuando el
// reloj fijo de arriba (marcado con data-doomsday-anchor) ya salió de la
// pantalla, así que nunca hay dos relojes a la vista. Se arrastra con mouse o
// con el dedo a cualquier altura y, al soltarlo, se pega al borde izquierdo o
// derecho más cercano (o hacia donde se lanzó). Tiene dos tamaños: tarjeta y
// burbuja redonda; donde no hay margen libre junto a la columna de contenido
// arranca como burbuja para no tapar las tarjetas. La × la quita y el
// interruptor "Flotante" del reloj de arriba la vuelve a poner.

const EDGE = 12;
const SIDEBAR = 320; // ancho del sidebar fijo de escritorio (lg:w-80)
const FULL_WIDTH = 236; // ancho de la tarjeta, para decidir si cabe en el margen libre
const DRAG_THRESHOLD = 6;
const SNAP_EASE = "cubic-bezier(0.32, 0.72, 0, 1)";

interface Viewport {
  w: number;
  h: number;
  lg: boolean;
}

function readViewport(): Viewport {
  // clientWidth/clientHeight excluyen la barra de scroll (innerWidth no).
  const root = document.documentElement;
  return { w: root.clientWidth, h: root.clientHeight, lg: window.matchMedia("(min-width: 1024px)").matches };
}

/** Límites donde puede quedar la burbuja sin tapar el sidebar ni la barra de fases fija. */
function getBounds(vp: Viewport, size: { w: number; h: number }) {
  let minY = EDGE;
  const nav = document.querySelector<HTMLElement>("[data-sticky-nav]");
  if (nav && nav.offsetParent !== null) {
    const rect = nav.getBoundingClientRect();
    if (rect.top <= 1) minY = rect.bottom + 8;
  }
  const minX = vp.lg ? SIDEBAR + EDGE : EDGE;
  const maxX = Math.max(minX, vp.w - size.w - EDGE);
  const maxY = Math.max(minY, vp.h - size.h - (vp.lg ? 20 : 16));
  return { minX, maxX, minY, maxY };
}

/** Espacio libre a la derecha de la columna de contenido (0 en mobile). */
function freeRightSpace(vp: Viewport) {
  const column = document.querySelector<HTMLElement>("[data-content-column]");
  if (!column) return 0;
  return vp.w - column.getBoundingClientRect().right;
}

export function DoomsdayBubble({ onOpen }: { onOpen: () => void }) {
  const { language } = useLanguage();
  const remaining = useCountdown();
  const prefs = useBubblePrefs();

  const [vp, setVp] = useState<Viewport | null>(null);
  const [anchorGone, setAnchorGone] = useState(false);
  const [size, setSize] = useState({ w: 64, h: 64 });
  const [dragPos, setDragPos] = useState<{ x: number; y: number } | null>(null);
  const [fits, setFits] = useState(false);
  const [placed, setPlaced] = useState(false);
  const [toast, setToast] = useState(false);

  const boxRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{
    id: number;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
    moved: boolean;
    lastX: number;
    lastT: number;
    vx: number;
    /** Última posición calculada (en ref: el estado puede no haberse renderizado al soltar). */
    x: number;
    y: number;
  } | null>(null);
  const suppressClick = useRef(false);

  // Viewport y margen libre, recalculados al cambiar el tamaño de la ventana.
  useEffect(() => {
    const update = () => {
      const next = readViewport();
      setVp(next);
      setFits(next.lg && freeRightSpace(next) >= FULL_WIDTH + EDGE * 2);
    };
    update();
    // Sin transición hasta la primera posición: si la página se recarga ya
    // bajada, la burbuja no debe "volar" desde la esquina.
    const frame = window.requestAnimationFrame(() => setPlaced(true));
    window.addEventListener("resize", update);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", update);
    };
  }, []);

  // ¿El reloj fijo de arriba ya salió de la pantalla?
  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      const anchors = Array.from(document.querySelectorAll<HTMLElement>("[data-doomsday-anchor]"));
      const shown = anchors.find((el) => el.offsetParent !== null);
      setAnchorGone(shown ? shown.getBoundingClientRect().bottom < 4 : false);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const minimized = prefs.minimized ?? !fits;
  const visible = Boolean(vp && remaining && anchorGone && !prefs.hidden);

  // Tamaño real de la burbuja (cambia entre tarjeta y burbuja redonda).
  useLayoutEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const observer = new ResizeObserver(() => setSize({ w: el.offsetWidth, h: el.offsetHeight }));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Ayuda de la primera vez: cómo moverla y cómo quitarla. Se marca como
  // vista a los 7 s o en cuanto el usuario la toca.
  const showHint = visible && !prefs.hintSeen;
  useEffect(() => {
    if (!showHint) return;
    const id = window.setTimeout(() => setBubblePrefs({ hintSeen: true }), 7000);
    return () => window.clearTimeout(id);
  }, [showHint]);

  const dismissHint = useCallback(() => {
    if (showHint) setBubblePrefs({ hintSeen: true });
  }, [showHint]);

  // El aviso de "quitado" dura 8 s, y no se va mientras el puntero está encima.
  const [toastHover, setToastHover] = useState(false);
  useEffect(() => {
    if (!toast || toastHover) return;
    const id = window.setTimeout(() => setToast(false), 8000);
    return () => window.clearTimeout(id);
  }, [toast, toastHover]);

  // Posición en reposo: pegada a su borde, a la altura guardada.
  let rest = { x: 0, y: 0 };
  let bounds = { minX: 0, maxX: 0, minY: 0, maxY: 0 };
  if (vp) {
    bounds = getBounds(vp, size);
    rest = {
      x: prefs.side === "left" ? bounds.minX : bounds.maxX,
      y: bounds.minY + Math.min(1, Math.max(0, prefs.yRatio)) * (bounds.maxY - bounds.minY),
    };
  }
  const pos = dragPos ?? rest;

  // El arrastre escucha en window y no solo en la burbuja: con un movimiento
  // rápido el puntero sale de ella antes de que se mueva, y en ese caso los
  // eventos de la burbuja dejan de llegar.
  function onPointerDown(event: React.PointerEvent<HTMLDivElement>) {
    if (drag.current) return; // ignora un segundo dedo
    if (event.button !== 0) return;
    dismissHint();
    suppressClick.current = false;
    const b = bounds;
    const sz = size;
    const d = {
      id: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      originX: pos.x,
      originY: pos.y,
      moved: false,
      lastX: event.clientX,
      lastT: event.timeStamp,
      vx: 0,
      x: pos.x,
      y: pos.y,
    };
    drag.current = d;

    // Fuera de los límites se sigue moviendo, pero con resistencia.
    const resist = (value: number, min: number, max: number) =>
      value < min ? min - Math.sqrt(min - value) * 3 : value > max ? max + Math.sqrt(value - max) * 3 : value;

    const move = (e: PointerEvent) => {
      if (e.pointerId !== d.id) return;
      const dx = e.clientX - d.startX;
      const dy = e.clientY - d.startY;
      if (!d.moved) {
        if (Math.hypot(dx, dy) < DRAG_THRESHOLD) return;
        d.moved = true;
      }
      e.preventDefault();
      const dt = Math.max(1, e.timeStamp - d.lastT);
      d.vx = (e.clientX - d.lastX) / dt;
      d.lastX = e.clientX;
      d.lastT = e.timeStamp;
      d.x = resist(d.originX + dx, b.minX, b.maxX);
      d.y = resist(d.originY + dy, b.minY, b.maxY);
      setDragPos({ x: d.x, y: d.y });
    };

    const up = (e: PointerEvent) => {
      if (e.pointerId !== d.id) return;
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      drag.current = null;
      if (!d.moved) {
        setDragPos(null);
        return;
      }
      suppressClick.current = true;
      // Si se suelta fuera de la burbuja no hay click que absorber.
      window.setTimeout(() => (suppressClick.current = false), 0);
      const centerX = d.x + sz.w / 2;
      let side: "left" | "right" = centerX < (b.minX + b.maxX + sz.w) / 2 ? "left" : "right";
      // Un lanzamiento rápido la manda hacia ese lado aunque no haya cruzado la mitad.
      if (Math.abs(d.vx) > 0.5) side = d.vx < 0 ? "left" : "right";
      const range = b.maxY - b.minY;
      const y = Math.min(b.maxY, Math.max(b.minY, d.y));
      setBubblePrefs({ side, yRatio: range > 0 ? (y - b.minY) / range : 1 });
      setDragPos(null);
    };

    window.addEventListener("pointermove", move, { passive: false });
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
  }

  function handleMainClick() {
    if (suppressClick.current) {
      suppressClick.current = false;
      return;
    }
    if (minimized) setBubblePrefs({ minimized: false });
    else onOpen();
  }

  const out = remaining?.doomsdayOut ?? false;
  const dragging = dragPos !== null;
  const onRight = prefs.side === "right";
  const hintBelow = pos.y < 140;

  // Burbuja redonda: días si falta más de uno; si no, horas y minutos.
  const miniValue = remaining
    ? remaining.days > 0
      ? String(remaining.days)
      : `${remaining.hours}:${String(remaining.minutes).padStart(2, "0")}`
    : "--";
  const miniUnit = remaining && remaining.days > 0 ? (language === "es" ? "días" : "days") : language === "es" ? "h : min" : "h : min";
  const secondsProgress = remaining ? remaining.seconds / 60 : 0;

  const iconButton =
    "flex h-7 w-7 items-center justify-center rounded-full text-zinc-400 transition-colors duration-150 hover:bg-white/10 hover:text-white active:scale-95";

  return (
    <>
      <div
        className="fixed top-0 left-0 z-40"
        style={{
          transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
          transition: dragging || !placed ? "none" : `transform 420ms ${SNAP_EASE}`,
          visibility: vp ? "visible" : "hidden",
          pointerEvents: visible ? "auto" : "none",
        }}
      >
        <div
          ref={boxRef}
          onPointerDown={onPointerDown}
          aria-hidden={!visible}
          className={`relative touch-none select-none ${dragging ? "cursor-grabbing" : "cursor-grab"} transition-[opacity,transform] duration-200 ease-out motion-reduce:transition-opacity ${
            visible ? "scale-100 opacity-100" : "scale-90 opacity-0"
          }`}
          style={{ transformOrigin: onRight ? "right center" : "left center" }}
        >
          {minimized ? (
            <button
              type="button"
              onClick={handleMainClick}
              tabIndex={visible ? 0 : -1}
              aria-label={`${remainingLabel(remaining, language)}. ${language === "es" ? "Toca para agrandar el reloj" : "Tap to expand the clock"}`}
              className={`relative flex h-16 w-16 flex-col items-center justify-center rounded-full border border-emerald-900/70 bg-zinc-950 text-zinc-100 shadow-xl shadow-black/40 ring-1 ring-white/5 transition-transform duration-150 ease-out ${dragging ? "scale-105" : "active:scale-95"}`}
            >
              {/* Anillo que avanza con los segundos. */}
              <svg viewBox="0 0 64 64" className="pointer-events-none absolute inset-0 -rotate-90" aria-hidden="true">
                <circle cx="32" cy="32" r="29.5" fill="none" stroke="rgba(16,185,129,0.15)" strokeWidth="2" />
                <circle
                  cx="32"
                  cy="32"
                  r="29.5"
                  fill="none"
                  stroke="rgb(52,211,153)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeDasharray={2 * Math.PI * 29.5}
                  strokeDashoffset={2 * Math.PI * 29.5 * (1 - secondsProgress)}
                />
              </svg>
              <span className={`absolute top-2 h-1.5 w-1.5 animate-pulse rounded-full ${out ? "bg-emerald-400" : "bg-red-500"}`} />
              <span className="mt-1 font-mono text-[15px] leading-none font-bold tabular-nums">{miniValue}</span>
              <span className="mt-0.5 text-[8px] tracking-wider text-zinc-500 uppercase">{miniUnit}</span>
            </button>
          ) : (
            <div
              className={`relative overflow-hidden rounded-2xl border border-emerald-900/60 bg-zinc-950/95 text-zinc-100 shadow-xl shadow-black/40 ring-1 ring-white/5 backdrop-blur-md transition-transform duration-150 ease-out ${dragging ? "scale-[1.03]" : ""}`}
              style={{ width: FULL_WIDTH }}
            >
              <span className="pointer-events-none absolute -top-8 -right-6 h-20 w-20 rounded-full bg-emerald-500/20 blur-2xl" />
              <div className="relative flex items-center justify-between gap-1 pt-1.5 pr-1 pl-3">
                <span className="flex items-center gap-2">
                  <span className="font-mono text-[10px] font-semibold tracking-[0.18em] text-emerald-400 uppercase">
                    Doomsday
                  </span>
                  <StatusPill out={out} compact />
                </span>
                <span className="flex items-center">
                  <button
                    type="button"
                    tabIndex={visible ? 0 : -1}
                    onPointerDown={(event) => event.stopPropagation()}
                    onClick={() => setBubblePrefs({ minimized: true })}
                    aria-label={language === "es" ? "Achicar el reloj" : "Shrink the clock"}
                    title={language === "es" ? "Achicar" : "Shrink"}
                    className={iconButton}
                  >
                    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden="true">
                      <path d="M4 8h8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    tabIndex={visible ? 0 : -1}
                    onPointerDown={(event) => event.stopPropagation()}
                    onClick={() => {
                      setBubblePrefs({ hidden: true });
                      setToast(true);
                    }}
                    aria-label={language === "es" ? "Quitar el reloj flotante" : "Remove the floating clock"}
                    title={language === "es" ? "Quitar" : "Remove"}
                    className={iconButton}
                  >
                    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden="true">
                      <path d="M4.5 4.5l7 7m0-7l-7 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                    </svg>
                  </button>
                </span>
              </div>
              <button
                type="button"
                onClick={handleMainClick}
                tabIndex={visible ? 0 : -1}
                aria-label={`${remainingLabel(remaining, language)}. ${language === "es" ? "Ver la lista Countdown to Doomsday" : "Open the Countdown to Doomsday watchlist"}`}
                className="relative block w-full px-3 pt-0.5 pb-2.5 text-left"
              >
                <TimerDigits remaining={remaining} size="md" />
              </button>
            </div>
          )}

          {/* Ayuda de la primera vez. */}
          <div
            role="status"
            className={`pointer-events-none absolute w-56 rounded-lg bg-zinc-900 px-3 py-2 text-[11px] leading-snug text-zinc-100 shadow-lg ring-1 ring-white/10 transition-[opacity,transform] duration-200 ease-out dark:bg-zinc-800 ${
              onRight ? "right-0" : "left-0"
            } ${hintBelow ? "top-full mt-2" : "bottom-full mb-2"} ${
              showHint && visible ? "translate-y-0 opacity-100" : `${hintBelow ? "-translate-y-1" : "translate-y-1"} opacity-0`
            }`}
          >
            {language === "es"
              ? minimized
                ? "Arrástrame a donde quieras. Tócame para agrandarme; con la × me quitas."
                : "Arrástrame a donde quieras. Con – me achicas y con × me quitas."
              : minimized
                ? "Drag me anywhere. Tap to expand; the × removes me."
                : "Drag me anywhere. – shrinks me and × removes me."}
          </div>
        </div>
      </div>

      {/* Aviso al quitarla: cómo deshacer y dónde volver a activarla. */}
      <div
        role="status"
        className={`fixed bottom-4 left-1/2 z-40 w-[min(92vw,26rem)] -translate-x-1/2 transition-[opacity,transform] duration-200 ease-out lg:left-[calc(50%+10rem)] ${
          toast ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0"
        }`}
      >
        <div
          onPointerEnter={() => setToastHover(true)}
          onPointerLeave={() => setToastHover(false)}
          className="flex items-center justify-between gap-3 rounded-xl bg-zinc-900 px-4 py-3 text-xs text-zinc-100 shadow-xl ring-1 ring-white/10">
          <span>
            {language === "es"
              ? "Reloj flotante quitado. Lo vuelves a activar con el interruptor «Flotante» del reloj de arriba."
              : "Floating clock removed. Turn it back on with the “Floating” switch on the clock at the top."}
          </span>
          <button
            type="button"
            tabIndex={toast ? 0 : -1}
            onClick={() => {
              setBubblePrefs({ hidden: false });
              setToast(false);
              setToastHover(false);
            }}
            className="shrink-0 rounded-md px-2 py-1 font-semibold text-emerald-400 hover:bg-white/10"
          >
            {language === "es" ? "Deshacer" : "Undo"}
          </button>
        </div>
      </div>
    </>
  );
}
