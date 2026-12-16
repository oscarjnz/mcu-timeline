/**
 * Fechas de estreno en cines que usa la UI (timer, insignias "En cines").
 *
 * Avengers: Doomsday se estrenó el 16 de diciembre de 2026 en varios mercados
 * internacionales (Reino Unido, Corea, Brasil, Emiratos; en República
 * Dominicana con funciones de medianoche, fecha oficial el 17) y el 18 en
 * Estados Unidos. Se toma el 16 a la medianoche local como el momento en que
 * el timer deja de contar hacia Doomsday.
 *
 * Avengers: Secret Wars: 17 de diciembre de 2027 (Marvel.com, reafirmado por
 * Disney en noviembre de 2026). Si Marvel la mueve, cambiar solo esta fecha y
 * el texto `SECRET_WARS_LABEL`.
 */
export const DOOMSDAY_RELEASE = new Date(2026, 11, 16, 0, 0, 0);
export const SECRET_WARS_RELEASE = new Date(2027, 11, 17, 0, 0, 0);

export const SECRET_WARS_LABEL = { es: "17 dic 2027", en: "Dec 17, 2027" };

/**
 * Entradas que se muestran con la insignia "En cines". Es una lista estática
 * (no se calcula con la hora del visitante) para no causar un hydration
 * mismatch. Quitar el id cuando la película salga de cartelera o llegue a
 * Disney+.
 */
export const NOW_IN_THEATERS = new Set<string>(["avengers-doomsday"]);
