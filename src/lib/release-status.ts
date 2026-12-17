/**
 * Fechas de estreno en cines que usa la UI (timer, insignias "En cines",
 * textos de la vista Countdown to Doomsday).
 *
 * Avengers: Doomsday: estreno oficial el viernes 18 de diciembre de 2026. La
 * hora sale del "AVENGERS: DOOMSDAY CLOCK", el live 24/7 del canal oficial de
 * Marvel Entertainment en YouTube (https://www.youtube.com/live/f17J3AXVK5w).
 * Leído el 17-dic-2026 a las 17:57 UTC: marcaba 11:02:51 con unos 24 s de
 * retraso del stream, o sea que llega a cero a las 05:00 UTC del 18 de
 * diciembre = medianoche de Nueva York (12:00 a. m. ET), 1:00 a. m. en
 * República Dominicana. Es un instante único para todo el mundo, igual que
 * el reloj oficial (no la medianoche local de cada visitante).
 *
 * Avengers: Secret Wars: 17 de diciembre de 2027 (Marvel.com, reafirmado por
 * Disney en noviembre de 2026). Se toma también la medianoche de Nueva York.
 * Si Marvel la mueve, cambiar solo esta fecha y `SECRET_WARS_LABEL`.
 */
export const DOOMSDAY_RELEASE = new Date("2026-12-18T05:00:00Z");
export const SECRET_WARS_RELEASE = new Date("2027-12-17T05:00:00Z");

export const SECRET_WARS_LABEL = { es: "17 dic 2027", en: "Dec 17, 2027" };

/**
 * Entradas que muestran la insignia "En cines" a partir de su fecha de
 * estreno (antes muestran "Estreno" con la fecha). La comparación con la hora
 * se hace solo en el cliente, después de montar, para no causar un hydration
 * mismatch. Quitar el id cuando la película salga de cartelera o llegue a
 * Disney+.
 */
export const THEATRICAL_RELEASES: Record<string, Date> = {
  "avengers-doomsday": DOOMSDAY_RELEASE,
};
