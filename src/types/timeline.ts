export type EntryType = "movie" | "tv" | "one-shot" | "special";

export type TmdbMediaType = "movie" | "tv";

export type PhaseNumber = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export interface TimelineEntry {
  id: string;
  titleEn: string;
  titleEs: string;
  type: EntryType;
  phase: PhaseNumber;
  order: number;
  dateLabelEn: string;
  dateLabelEs: string;
  justificationEn: string;
  justificationEs: string;
  tmdbSearchTitle: string;
  tmdbMediaType: TmdbMediaType;
  tmdbYear?: number;
  outsideTime?: boolean;
  earthVariant?: string;
  universeEn?: string;
  universeEs?: string;
  postCreditsEn?: string;
  postCreditsEs?: string;
  triviaEn?: string[];
  triviaEs?: string[];
  hasFutureSpoilers?: boolean;
  /**
   * Part of the "Countdown to Avengers: Doomsday" watchlist: Disney+'s official
   * collection plus VisionQuest, added because its finale leads into the film.
   */
  inDoomsdayCountdown?: boolean;
}

/** Tipo de pieza de la campaña promocional de una entrega. */
export type PromoKind =
  | "teaser"
  | "trailer"
  | "special-look"
  | "tv-spot"
  | "clip"
  | "featurette"
  | "event"
  | "promo";

/**
 * Video oficial de la campaña de una entrega (tráiler, teaser, spot, etc.).
 * No es parte de la obra: el modal lo muestra oculto por defecto.
 */
export interface PromoVideo {
  kind: PromoKind;
  /** Título oficial tal cual se publicó (en inglés, sin traducir). */
  title: string;
  /** Fecha de publicación (YYYY-MM-DD). */
  date: string;
  /** ID del video en YouTube, verificado contra el canal oficial. */
  youtubeId?: string;
  /** Canal o cuenta que lo publicó. */
  channel: string;
  /** Enlace externo cuando no existe un video oficial en YouTube. */
  url?: string;
  /** Descripción breve y sin detalles de trama. */
  noteEn: string;
  noteEs: string;
}

/** Cómic (o arco de cómics) en el que se inspira una entrega. */
export interface ComicReference {
  /** Título original de la serie o arco, sin traducir (ej. "Civil War"). */
  title: string;
  /** Números concretos, si aplica (ej. "#1-7"). */
  issues?: string;
  /** Año o rango de publicación (ej. "2006-2007"). */
  years?: string;
  /** Guionista(s) y dibujante(s) principales. */
  creators?: string;
  /** Qué toma la entrega de ese cómic. */
  noteEn: string;
  noteEs: string;
  /** Artículo de referencia (Marvel Database u otra fuente verificable). */
  sourceUrl?: string;
}

/** Qué le hace una versión a la película respecto de la de cines. */
export type VersionChangeKind = "added" | "extended" | "removed" | "replaced" | "visual";

export interface VersionChange {
  kind: VersionChangeKind;
  textEn: string;
  textEs: string;
  /** Escena de créditos (mitad o post-créditos), para agruparla aparte. */
  credits?: boolean;
  /** Si la escena ocurre en otro punto de la cronología, la entrada donde cae. */
  happensAfterId?: string;
  happensNoteEn?: string;
  happensNoteEs?: string;
}

export type FilmVersionKind = "theatrical" | "extended" | "re-release" | "alternate";

/** Una versión concreta de una película (la de cines, una extendida, un reestreno...). */
export interface FilmVersion {
  id: string;
  kind: FilmVersionKind;
  /** Nombre oficial, sin traducir cuando es un título (ej. "The Rogue Cut"). */
  nameEn: string;
  nameEs: string;
  /** Nombre corto para la insignia de la tarjeta (ej. "Encore", "Rogue Cut"). */
  shortNameEn?: string;
  shortNameEs?: string;
  /** Fecha de estreno de esta versión (YYYY-MM-DD). */
  date: string;
  /** Dónde se estrenó: cines, Blu-ray, digital. */
  outletEn: string;
  outletEs: string;
  /** Duración en minutos (para la barra comparativa). */
  runtime?: number;
  runtimeLabelEn?: string;
  runtimeLabelEs?: string;
  summaryEn: string;
  summaryEs: string;
  changes?: VersionChange[];
  /** Dónde verla hoy. */
  whereEn?: string;
  whereEs?: string;
}

export interface EntryVersions {
  /** id de la versión que el sitio recomienda para seguir la cronología. */
  definitiveId: string;
  verdictEn: string;
  verdictEs: string;
  versions: FilmVersion[];
  sources: { label: string; url: string }[];
}

/** Nota en una entrada cuyo contenido ya está incluido en la versión de otra. */
export interface VersionCrossRef {
  targetId: string;
  textEn: string;
  textEs: string;
}

export interface Phase {
  number: PhaseNumber;
  nameEn: string;
  nameEs: string;
  subtitleEn: string;
  subtitleEs: string;
}
