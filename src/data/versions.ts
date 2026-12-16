import type { EntryVersions, VersionCrossRef } from "@/types/timeline";

/**
 * Versiones de cada película: la de cines, extendidas, reestrenos con material
 * nuevo y ediciones alternativas. Cada dato se verificó (diciembre de 2026) en
 * las fuentes enlazadas en `sources`. Solo hay entradas para películas que de
 * verdad tienen más de una versión; el resto no aparece aquí a propósito.
 *
 * `definitiveId` es la versión que el sitio recomienda para seguir la
 * cronología (la más completa), y `verdict` explica por qué.
 * `happensAfterId` en una escena nueva indica que ocurre en otro punto del
 * timeline: la vista cronológica la muestra ahí como una "escena fuera de lugar".
 */
export const filmVersions: Record<string, EntryVersions> = {
  "avengers-endgame": {
    definitiveId: "encore",
    verdictEn:
      "Watch Avengers Endgame: Encore. It is the same 2019 film with a new color grade, an extended ending and new credits scenes that bridge directly into Avengers: Doomsday; the Russos called it \"required viewing\" for Doomsday. If you prefer the closed 2019 ending, the original cut is still on Disney+ on its own page.",
    verdictEs:
      "Ve Avengers Endgame: Encore. Es la misma película de 2019 con nueva corrección de color, un final extendido y escenas de créditos nuevas que conectan directo con Avengers: Doomsday; los Russo la llamaron \"de visión obligatoria\" antes de Doomsday. Si prefieres el final cerrado de 2019, la versión original sigue en Disney+ en su propia página.",
    versions: [
      {
        id: "theatrical",
        kind: "theatrical",
        nameEn: "Original theatrical cut",
        nameEs: "Versión original de cines",
        date: "2019-04-26",
        outletEn: "Theaters",
        outletEs: "Cines",
        runtime: 181,
        summaryEn:
          "The version that closed the Infinity Saga: Steve stays in the past with Peggy, there is no scene after the credits, and the credits end with the sound of Tony Stark hammering his first armor.",
        summaryEs:
          "La versión que cerró la Saga del Infinito: Steve se queda en el pasado con Peggy, no hay escena después de los créditos y estos terminan con el sonido de Tony Stark martillando su primera armadura.",
        whereEn: "Disney+ (still available as \"Avengers: Endgame\").",
        whereEs: "Disney+ (sigue disponible como \"Avengers: Endgame\").",
      },
      {
        id: "rerelease-2019",
        kind: "re-release",
        nameEn: "June 2019 re-release",
        nameEs: "Reestreno de junio de 2019",
        date: "2019-06-28",
        outletEn: "Theaters (limited)",
        outletEs: "Cines (temporada corta)",
        runtime: 181,
        runtimeLabelEn: "181 min + about 7 min of extras after the film",
        runtimeLabelEs: "181 min + unos 7 min de extras al final",
        summaryEn:
          "Not a new cut: the film was unchanged, and about seven minutes of extras played after it to push the box office past Avatar.",
        summaryEs:
          "No es un nuevo montaje: la película era la misma, y al final se proyectaban unos siete minutos de extras para superar en taquilla a Avatar.",
        changes: [
          {
            kind: "added",
            textEn: "A tribute to Stan Lee.",
            textEs: "Un homenaje a Stan Lee.",
          },
          {
            kind: "added",
            textEn: "A deleted scene with unfinished visual effects.",
            textEs: "Una escena eliminada con los efectos visuales sin terminar.",
          },
          {
            kind: "added",
            textEn: "The opening scene of Spider-Man: Far From Home, released a few days later.",
            textEs: "La escena de apertura de Spider-Man: Far From Home, que se estrenaba días después.",
          },
        ],
        whereEn: "Not available: it only existed in theaters.",
        whereEs: "No disponible: solo existió en cines.",
      },
      {
        id: "encore",
        kind: "re-release",
        nameEn: "Avengers Endgame: Encore",
        nameEs: "Avengers Endgame: Encore",
        shortNameEn: "Encore",
        shortNameEs: "Encore",
        date: "2026-09-25",
        outletEn: "Theaters; Disney+ since November 13, 2026",
        outletEs: "Cines; Disney+ desde el 13 de noviembre de 2026",
        runtime: 185,
        runtimeLabelEn: "183 min in standard theaters, 186-187 in IMAX and Infinity Vision, about 185 on Disney+",
        runtimeLabelEs: "183 min en salas normales, 186-187 en IMAX e Infinity Vision, unos 185 en Disney+",
        summaryEn:
          "New footage shot by the Russos during Doomsday's production, all of it at the end of the film and in its credits. In standard theaters only about two minutes were added; the TVA scene was exclusive to IMAX and Infinity Vision. The Disney+ version includes all four new scenes.",
        summaryEs:
          "Material nuevo que los Russo filmaron durante la producción de Doomsday, todo al final de la película y en sus créditos. En salas normales solo se añadieron unos dos minutos; la escena de la TVA fue exclusiva de IMAX e Infinity Vision. La versión de Disney+ incluye las cuatro escenas nuevas.",
        changes: [
          {
            kind: "visual",
            textEn: "New, more saturated color grading across the whole film.",
            textEs: "Nueva corrección de color, más saturada, en toda la película.",
          },
          {
            kind: "extended",
            textEn:
              "Extended ending: after Steve decides to stay with Peggy, a Loki variant visits them and says he can help them both.",
            textEs:
              "Final extendido: después de que Steve decide quedarse con Peggy, una variante de Loki los visita y les dice que puede ayudarlos a ambos.",
            happensAfterId: "loki-s2",
            happensNoteEn:
              "Tom Hiddleston explained that this Loki comes from after the second season of Loki: he is already the God of Stories at the End of Time.",
            happensNoteEs:
              "Tom Hiddleston explicó que este Loki viene de después de la segunda temporada de Loki: ya es el dios de las historias en el Fin del Tiempo.",
          },
          {
            kind: "added",
            credits: true,
            textEn:
              "Mid-credits scene: Bruce Banner, isolating himself in an underground military cell, is teleported out by Victor von Doom, who says he has come to \"collect\" him.",
            textEs:
              "Escena a mitad de créditos: Bruce Banner, aislado en una celda militar subterránea, es teletransportado por Victor von Doom, que dice venir a \"recolectarlo\".",
            happensAfterId: "spider-man-brand-new-day",
            happensNoteEn:
              "Banner is isolating himself because of the incident shown in Spider-Man: Brand New Day, so this scene takes place after that film.",
            happensNoteEs:
              "Banner se aísla por el incidente que se ve en Spider-Man: Brand New Day, así que esta escena ocurre después de esa película.",
          },
          {
            kind: "added",
            credits: true,
            textEn:
              "Second mid-credits scene: at the TVA, Ouroboros, Casey and Mobius detect an incursion between Earth-10005 and Earth-1127 and realize the multiverse is collapsing.",
            textEs:
              "Segunda escena a mitad de créditos: en la TVA, Ouroboros, Casey y Mobius detectan una incursión entre Earth-10005 y Earth-1127 y se dan cuenta de que el multiverso está colapsando.",
          },
          {
            kind: "replaced",
            credits: true,
            textEn:
              "Final tag reworked: the hammering heard at the end of the credits, originally Tony forging his first armor, now turns out to be Doom forging his mask.",
            textEs:
              "Cierre rehecho: el martilleo del final de los créditos, que en 2019 era Tony forjando su primera armadura, ahora resulta ser Doom forjando su máscara.",
          },
        ],
        whereEn: "Disney+, on its own page (\"Avengers Endgame: Encore\").",
        whereEs: "Disney+, en su propia página (\"Avengers Endgame: Encore\").",
      },
    ],
    sources: [
      { label: "Wikipedia: Avengers Endgame: Encore", url: "https://en.wikipedia.org/wiki/Avengers_Endgame:_Encore" },
      { label: "Disney+: Avengers Endgame: Encore", url: "https://www.disneyplus.com/explore/articles/avengers-endgame-encore" },
      {
        label: "Forbes: Encore llega a Disney+",
        url: "https://www.forbes.com/sites/timlammers/2026/11/11/avengers-endgame-encore-follows-successful-theatrical-release-with-disney-date/",
      },
    ],
  },

  "spider-man-brand-new-day": {
    definitiveId: "extended",
    verdictEn:
      "Watch the extended version, Spider-Man: [Brand New] Brand New Day. It adds Claire Temple's return, longer fights and, above all, a post-credits scene with Doctor Strange that leads into Avengers: Doomsday. It is also the version Netflix will stream. Keep in mind it drops the original post-credits scene (Ned's Spider-Man tracker).",
    verdictEs:
      "Ve la versión extendida, Spider-Man: [Brand New] Brand New Day. Suma el regreso de Claire Temple, peleas más largas y, sobre todo, una escena post-créditos con Doctor Strange que conecta con Avengers: Doomsday. Además es la versión que tendrá Netflix. Ten en cuenta que quita la escena post-créditos original (el rastreador de Spider-Man de Ned).",
    versions: [
      {
        id: "theatrical",
        kind: "theatrical",
        nameEn: "Theatrical cut",
        nameEs: "Versión de cines",
        date: "2026-07-31",
        outletEn: "Theaters; digital since October 6, 2026; Blu-ray since December 15, 2026",
        outletEs: "Cines; digital desde el 6 de octubre de 2026; Blu-ray desde el 15 de diciembre de 2026",
        runtime: 145,
        summaryEn:
          "The original release. Its only post-credits scene shows Ned's Spider-Man tracking app pulling away from Earth.",
        summaryEs:
          "El estreno original. Su única escena post-créditos muestra la aplicación de rastreo de Spider-Man de Ned alejándose de la Tierra.",
        whereEn: "Digital purchase or rental and Blu-ray.",
        whereEs: "Compra o alquiler digital y Blu-ray.",
      },
      {
        id: "extended",
        kind: "extended",
        nameEn: "Spider-Man: [Brand New] Brand New Day",
        nameEs: "Spider-Man: [Brand New] Brand New Day",
        shortNameEn: "Extended",
        shortNameEs: "Extendida",
        date: "2026-12-04",
        outletEn: "Theaters; Netflix (US) from December 29, 2026",
        outletEs: "Cines; Netflix (EE. UU.) desde el 29 de diciembre de 2026",
        runtime: 152,
        runtimeLabelEn: "About 152 min (2 h 32 min, Fandango listing); around 7 to 10 extra minutes",
        runtimeLabelEs: "Unos 152 min (2 h 32 min según Fandango); entre 7 y 10 minutos más",
        summaryEn:
          "Extended cut released by Sony four months after the premiere: restored deleted scenes, longer action sequences, new credits scenes and a blooper reel.",
        summaryEs:
          "Montaje extendido que Sony estrenó cuatro meses después del estreno: escenas eliminadas restauradas, secuencias de acción más largas, escenas de créditos nuevas y tomas falsas.",
        changes: [
          {
            kind: "added",
            textEn:
              "Claire Temple (Rosario Dawson) returns: Peter visits her at the hospital after his fight with Scorpion, she calls herself a \"Night Nurse\" and advises him to balance his life.",
            textEs:
              "Vuelve Claire Temple (Rosario Dawson): Peter la visita en el hospital tras su pelea con Scorpion, ella se presenta como \"Night Nurse\" y le aconseja equilibrar su vida.",
          },
          {
            kind: "added",
            textEn:
              "To cover for him, Claire volunteers Spider-Man for a flu shot demonstration in a classroom: the needle breaks on his skin and the kids discover he can summon spiders.",
            textEs:
              "Para encubrirlo, Claire ofrece a Spider-Man para una demostración de vacunas en un salón: la aguja se rompe contra su piel y los niños descubren que puede invocar arañas.",
          },
          {
            kind: "extended",
            textEn:
              "Longer swinging sequence: Spider-Man falls into a construction site where the workers are having lunch and leaves saying \"New York forever\".",
            textEs:
              "Más balanceo por la ciudad: Spider-Man cae en una obra donde los obreros almuerzan y se va diciendo \"New York forever\".",
          },
          {
            kind: "extended",
            textEn: "The Hulk fight is longer: Hulk pins Spider-Man under a puddle of water and he frees himself with the Shocker's gauntlet.",
            textEs: "La pelea con Hulk es más larga: Hulk hunde a Spider-Man en un charco y él se libera con el guante de Shocker.",
          },
          {
            kind: "extended",
            textEn: "While controlling minds, Jean Grey crashes a wedding and makes the bride tell the groom she is in love with his brother.",
            textEs: "Mientras controla mentes, Jean Grey irrumpe en una boda y hace que la novia le diga al novio que está enamorada de su hermano.",
          },
          {
            kind: "added",
            textEn: "Aboard the Punisher's submarine, Peter covers a sleeping MJ with a blanket before going back to work.",
            textEs: "En el submarino del Punisher, Peter arropa a MJ mientras duerme antes de volver a trabajar.",
          },
          {
            kind: "added",
            textEn: "Frank Castle explains how he got the submarine and introduces a seagull he named Bill.",
            textEs: "Frank Castle explica cómo consiguió el submarino y presenta a una gaviota a la que llamó Bill.",
          },
          {
            kind: "extended",
            textEn: "Longer fights against the Hand and Damage Control, plus a slightly longer opening tank chase.",
            textEs: "Peleas más largas contra la Mano y Damage Control, y una persecución del tanque del inicio un poco más larga.",
          },
          {
            kind: "added",
            credits: true,
            textEn:
              "New mid-credits scene: Bill Metzger flees New York with Peter's inhibitor chip while a news report talks about a secret genetics project, setting up the X-Men.",
            textEs:
              "Nueva escena a mitad de créditos: Bill Metzger huye de Nueva York con el chip inhibidor de Peter mientras un noticiero habla de un proyecto genético secreto, preparando a los X-Men.",
          },
          {
            kind: "added",
            credits: true,
            textEn: "A blooper reel plays over the credits.",
            textEs: "Tomas falsas durante los créditos.",
          },
          {
            kind: "added",
            credits: true,
            textEn:
              "New post-credits scene: Doctor Strange breaks into the Sanctum through a mirror and tells Wong that whoever is causing the incursions is \"collecting\" anyone who could stop them, Banner and Carol Danvers included. Doom's runes appear as something breaks through the defenses.",
            textEs:
              "Nueva escena post-créditos: Doctor Strange entra al Sanctum a través de un espejo y le cuenta a Wong que quien causa las incursiones está \"recolectando\" a todos los que podrían detenerlo, incluidos Banner y Carol Danvers. Aparecen las runas de Doom mientras algo atraviesa las defensas.",
          },
          {
            kind: "removed",
            credits: true,
            textEn: "The original post-credits scene (Ned's Spider-Man tracker drifting into space) is not in this version.",
            textEs: "La escena post-créditos original (el rastreador de Spider-Man de Ned perdiéndose en el espacio) no está en esta versión.",
          },
        ],
        whereEn: "Netflix in the US from December 29, 2026 (announced as the extended version).",
        whereEs: "Netflix en EE. UU. desde el 29 de diciembre de 2026 (anunciada como la versión extendida).",
      },
    ],
    sources: [
      { label: "Wikipedia: Spider-Man: Brand New Day", url: "https://en.wikipedia.org/wiki/Spider-Man:_Brand_New_Day" },
      {
        label: "Screen Rant: cada escena nueva",
        url: "https://screenrant.com/spider-man-brand-new-day-extended-release-new-scenes-footage-explained/",
      },
      {
        label: "CBR: las 8 escenas nuevas",
        url: "https://www.cbr.com/spider-man-brand-new-day-extended-re-release-new-scenes-ranked-list/",
      },
      {
        label: "What's on Netflix: fecha de la versión extendida",
        url: "https://www.whats-on-netflix.com/news/spider-man-brand-new-day-netflix-us-release-date-december-2026/",
      },
    ],
  },

  "spider-man-no-way-home": {
    definitiveId: "more-fun-stuff",
    verdictEn:
      "Watch The More Fun Stuff Version if you can (sold digitally as the Extended Cut). It adds more of the three Peters together and replaces the Multiverse of Madness teaser with a real post-credits scene. The theatrical cut tells the same story, so nothing essential is lost either way.",
    verdictEs:
      "Ve The More Fun Stuff Version si puedes (se vende en digital como Extended Cut). Suma más momentos de los tres Peter juntos y cambia el avance de Multiverse of Madness por una escena post-créditos de verdad. La versión de cines cuenta la misma historia, así que no te pierdes nada esencial con ninguna.",
    versions: [
      {
        id: "theatrical",
        kind: "theatrical",
        nameEn: "Theatrical cut",
        nameEs: "Versión de cines",
        date: "2021-12-17",
        outletEn: "Theaters",
        outletEs: "Cines",
        runtime: 148,
        summaryEn: "The original release, whose post-credits slot was a teaser trailer for Doctor Strange in the Multiverse of Madness.",
        summaryEs: "El estreno original, cuyo espacio post-créditos era un avance de Doctor Strange in the Multiverse of Madness.",
      },
      {
        id: "more-fun-stuff",
        kind: "extended",
        nameEn: "The More Fun Stuff Version",
        nameEs: "The More Fun Stuff Version",
        shortNameEn: "More Fun Stuff",
        shortNameEs: "More Fun Stuff",
        date: "2022-09-01",
        outletEn: "Theaters; digital as \"Extended Cut\" since October 18, 2022",
        outletEs: "Cines; digital como \"Extended Cut\" desde el 18 de octubre de 2022",
        runtime: 159,
        runtimeLabelEn: "About 11 to 13 extra minutes (Sony said 11, Wikipedia counts about 13)",
        runtimeLabelEs: "Entre 11 y 13 minutos más (Sony habló de 11, Wikipedia cuenta unos 13)",
        summaryEn: "Released for Spider-Man's 60th anniversary in comics, with extended and deleted scenes throughout the film.",
        summaryEs: "Se estrenó por los 60 años de Spider-Man en los cómics, con escenas extendidas y eliminadas a lo largo de toda la película.",
        changes: [
          {
            kind: "added",
            textEn: "An introduction by Tom Holland, Tobey Maguire and Andrew Garfield.",
            textEs: "Una introducción de Tom Holland, Tobey Maguire y Andrew Garfield.",
          },
          {
            kind: "extended",
            textEn: "More of Peter and May being interrogated by the Department of Damage Control.",
            textEs: "Más del interrogatorio de Peter y May en el Departamento de Control de Daños.",
          },
          {
            kind: "added",
            textEn: "A restored scene with Harry Holland (Tom's brother) as a thief.",
            textEs: "Una escena restaurada con Harry Holland (hermano de Tom) como ladrón.",
          },
          {
            kind: "added",
            textEn: "More of Peter back at school, Flash's interviews with Peter, teachers and classmates, and Daily Bugle reports.",
            textEs: "Más de Peter de vuelta en la escuela, las entrevistas de Flash a Peter, profesores y compañeros, y reportajes del Daily Bugle.",
          },
          {
            kind: "added",
            textEn: "More in the Sanctum's basement, an elevator ride with May, Peter and the villains, and an extra scene with Matt Murdock and Happy.",
            textEs: "Más en el sótano del Sanctum, un viaje en ascensor con May, Peter y los villanos, y una escena extra de Matt Murdock con Happy.",
          },
          {
            kind: "extended",
            textEn: "More time with the three Peters together.",
            textEs: "Más tiempo con los tres Peter juntos.",
          },
          {
            kind: "replaced",
            credits: true,
            textEn: "The Multiverse of Madness teaser is replaced by a new post-credits scene showing the effects of Strange's second spell.",
            textEs: "El avance de Multiverse of Madness se cambia por una escena post-créditos nueva que muestra los efectos del segundo hechizo de Strange.",
          },
        ],
        whereEn: "Digital purchase or rental, as \"Spider-Man: No Way Home Extended Cut\".",
        whereEs: "Compra o alquiler digital, como \"Spider-Man: No Way Home Extended Cut\".",
      },
    ],
    sources: [
      { label: "Wikipedia: Spider-Man: No Way Home", url: "https://en.wikipedia.org/wiki/Spider-Man:_No_Way_Home" },
      {
        label: "Cinemark: The More Fun Stuff Version",
        url: "https://www.cinemark.com/movie-news/articles/spider-man-no-way-home-more-fun-stuff-version-extended-deleted-scenes-theatres",
      },
    ],
  },

  "spider-man-far-from-home": {
    definitiveId: "extended",
    verdictEn:
      "The extended cut only played in theaters in 2019, but its four extra minutes are the scenes of Peter preparing for his trip, which Sony released as the short Peter's To-Do List. Watching that short (placed right before this film on this timeline) and then the theatrical cut is equivalent to the extended version.",
    verdictEs:
      "La versión extendida solo pasó por cines en 2019, pero sus cuatro minutos extra son las escenas de Peter preparándose para el viaje, que Sony publicó como el corto Peter's To-Do List. Ver ese corto (justo antes de esta película en este timeline) y luego la versión de cines equivale a la versión extendida.",
    versions: [
      {
        id: "theatrical",
        kind: "theatrical",
        nameEn: "Theatrical cut",
        nameEs: "Versión de cines",
        date: "2019-07-02",
        outletEn: "Theaters",
        outletEs: "Cines",
        runtime: 129,
        summaryEn: "The original release, the last film of Phase Three.",
        summaryEs: "El estreno original, la última película de la Fase 3.",
      },
      {
        id: "extended",
        kind: "extended",
        nameEn: "Extended cut",
        nameEs: "Versión extendida",
        shortNameEn: "Extended",
        shortNameEs: "Extendida",
        date: "2019-08-29",
        outletEn: "Theaters (Labor Day weekend re-release)",
        outletEs: "Cines (reestreno del fin de semana del Día del Trabajo en EE. UU.)",
        runtime: 133,
        runtimeLabelEn: "About 4 extra minutes",
        runtimeLabelEs: "Unos 4 minutos más",
        summaryEn: "A re-release with about four minutes of new footage and a poster designed by a fan-art contest winner.",
        summaryEs: "Un reestreno con unos cuatro minutos de material nuevo y un póster diseñado por el ganador de un concurso de fan art.",
        changes: [
          {
            kind: "added",
            textEn:
              "Peter running errands before the trip to Europe (crossing items off his to-do list), the same footage later released as the short Peter's To-Do List.",
            textEs:
              "Peter haciendo mandados antes del viaje a Europa (tachando su lista de pendientes), el mismo material que después salió como el corto Peter's To-Do List.",
          },
        ],
        whereEn: "Not sold as a cut; its footage is the short Peter's To-Do List (on the film's home release).",
        whereEs: "No se vende como montaje; su material es el corto Peter's To-Do List (en la edición doméstica de la película).",
      },
    ],
    sources: [
      { label: "Wikipedia: Spider-Man: Far From Home", url: "https://en.wikipedia.org/wiki/Spider-Man:_Far_From_Home" },
      { label: "IMDb News: el material extra", url: "https://www.imdb.com/news/ni62600796/" },
    ],
  },

  "x-men-days-of-future-past": {
    definitiveId: "rogue-cut",
    verdictEn:
      "Watch The Rogue Cut. It is not just longer: it restores a whole subplot (the rescue of Rogue) that changes how the future storyline works, gives Mystique and Beast a scene together, and adds a mid-credits scene with Trask.",
    verdictEs:
      "Ve The Rogue Cut. No es solo más larga: recupera toda una subtrama (el rescate de Rogue) que cambia cómo funciona la historia del futuro, les da una escena juntos a Mystique y Beast y añade una escena a mitad de créditos con Trask.",
    versions: [
      {
        id: "theatrical",
        kind: "theatrical",
        nameEn: "Theatrical cut",
        nameEs: "Versión de cines",
        date: "2014-05-23",
        outletEn: "Theaters",
        outletEs: "Cines",
        runtime: 132,
        summaryEn: "The original release, in which Rogue (Anna Paquin) only appears in a brief cameo.",
        summaryEs: "El estreno original, en el que Rogue (Anna Paquin) solo aparece en un cameo breve.",
        whereEn: "Disney+.",
        whereEs: "Disney+.",
      },
      {
        id: "rogue-cut",
        kind: "alternate",
        nameEn: "The Rogue Cut",
        nameEs: "The Rogue Cut",
        shortNameEn: "Rogue Cut",
        shortNameEs: "Rogue Cut",
        date: "2015-07-14",
        outletEn: "Blu-ray and digital",
        outletEs: "Blu-ray y digital",
        runtime: 149,
        runtimeLabelEn: "17 extra minutes",
        runtimeLabelEs: "17 minutos más",
        summaryEn: "An alternate version with 17 minutes of unused footage, built around Rogue's role.",
        summaryEs: "Una versión alternativa con 17 minutos de material no usado, construida alrededor del papel de Rogue.",
        changes: [
          {
            kind: "added",
            textEn:
              "In 2023, after Kitty is wounded, Iceman (here dating Kitty) proposes rescuing Rogue from the ruins of Cerebro at the old X-Mansion. Xavier, Magneto and Iceman succeed, but Iceman dies there instead of in the final battle.",
            textEs:
              "En 2023, después de que Kitty resulta herida, Iceman (aquí pareja de Kitty) propone rescatar a Rogue de las ruinas de Cerebro en la antigua mansión X. Xavier, Magneto e Iceman lo logran, pero Iceman muere ahí y no en la batalla final.",
          },
          {
            kind: "replaced",
            textEn: "Rogue takes over from Kitty to keep Wolverine's mind in 1973 until history changes.",
            textEs: "Rogue reemplaza a Kitty para mantener la mente de Wolverine en 1973 hasta que la historia cambia.",
          },
          {
            kind: "replaced",
            textEn: "The Sentinels find the X-Men through a tracker in a Sentinel hand cut off during the escape, instead of simply showing up.",
            textEs: "Los Centinelas encuentran a los X-Men gracias a un rastreador en una mano de Centinela cortada durante la huida, en vez de simplemente aparecer.",
          },
          {
            kind: "added",
            textEn: "In 1973, Mystique stops at the X-Mansion, nearly rekindles her romance with Beast and destroys Cerebro so Xavier cannot find her.",
            textEs: "En 1973, Mystique pasa por la mansión X, casi retoma su romance con Beast y destruye Cerebro para que Xavier no pueda encontrarla.",
          },
          {
            kind: "added",
            credits: true,
            textEn: "New mid-credits scene: Bolivar Trask imprisoned in Magneto's old cell beneath the Pentagon.",
            textEs: "Nueva escena a mitad de créditos: Bolivar Trask preso en la antigua celda de Magneto bajo el Pentágono.",
          },
        ],
        whereEn: "Blu-ray and digital purchase (Disney+ carries the theatrical cut).",
        whereEs: "Blu-ray y compra digital (Disney+ tiene la versión de cines).",
      },
    ],
    sources: [{ label: "Wikipedia: X-Men: Days of Future Past", url: "https://en.wikipedia.org/wiki/X-Men:_Days_of_Future_Past" }],
  },

  "the-wolverine": {
    definitiveId: "unleashed",
    verdictEn:
      "Watch the Unleashed Extended Edition if you have it: same story, with a longer ninja battle and more character moments, unrated. The theatrical cut is complete on its own.",
    verdictEs:
      "Ve la Unleashed Extended Edition si la tienes: misma historia, con una batalla contra los ninjas más larga y más momentos entre personajes, sin clasificación. La versión de cines está completa por sí sola.",
    versions: [
      {
        id: "theatrical",
        kind: "theatrical",
        nameEn: "Theatrical cut",
        nameEs: "Versión de cines",
        date: "2013-07-26",
        outletEn: "Theaters",
        outletEs: "Cines",
        runtime: 126,
        summaryEn: "The original PG-13 release.",
        summaryEs: "El estreno original, apto para mayores de 13.",
        whereEn: "Disney+.",
        whereEs: "Disney+.",
      },
      {
        id: "unleashed",
        kind: "extended",
        nameEn: "Unleashed Extended Edition",
        nameEs: "Unleashed Extended Edition",
        shortNameEn: "Unleashed",
        shortNameEs: "Unleashed",
        date: "2013-12-03",
        outletEn: "Blu-ray",
        outletEs: "Blu-ray",
        runtime: 132,
        runtimeLabelEn: "Promoted as 12 extra minutes; the BBFC lists 132 min, only 6 more",
        runtimeLabelEs: "Promocionada con 12 minutos más; la BBFC registra 132 min, solo 6 más",
        summaryEn: "An unrated extended cut included in the Blu-ray.",
        summaryEs: "Un montaje extendido sin clasificación incluido en el Blu-ray.",
        changes: [
          {
            kind: "extended",
            textEn: "A longer battle with Harada's ninjas at the start of the third act.",
            textEs: "Una batalla más larga con los ninjas de Harada al inicio del tercer acto.",
          },
          {
            kind: "extended",
            textEn: "Additional footage in character moments throughout the film.",
            textEs: "Material adicional en los momentos entre personajes a lo largo de la película.",
          },
        ],
        whereEn: "Blu-ray.",
        whereEs: "Blu-ray.",
      },
    ],
    sources: [{ label: "Wikipedia: The Wolverine", url: "https://en.wikipedia.org/wiki/The_Wolverine_(film)" }],
  },

  "deadpool-2": {
    definitiveId: "super-duper",
    verdictEn:
      "For the most complete version, watch The Super Duper $@%!#& Cut, director David Leitch's longer cut with extra jokes and changed credits gags. Critics found it adds little, so the theatrical cut is a fine choice. Once Upon a Deadpool is a PG-13 curiosity, not a replacement.",
    verdictEs:
      "Para la versión más completa, ve The Super Duper $@%!#& Cut, el montaje más largo del director David Leitch con chistes extra y gags de créditos cambiados. La crítica opinó que aporta poco, así que la versión de cines es una buena elección. Once Upon a Deadpool es una curiosidad apta para mayores de 13, no un reemplazo.",
    versions: [
      {
        id: "theatrical",
        kind: "theatrical",
        nameEn: "Theatrical cut",
        nameEs: "Versión de cines",
        date: "2018-05-18",
        outletEn: "Theaters",
        outletEs: "Cines",
        runtime: 119,
        summaryEn: "The original R-rated release.",
        summaryEs: "El estreno original, para mayores de edad.",
        whereEn: "Disney+.",
        whereEs: "Disney+.",
      },
      {
        id: "super-duper",
        kind: "extended",
        nameEn: "The Super Duper $@%!#& Cut",
        nameEs: "The Super Duper $@%!#& Cut",
        shortNameEn: "Super Duper Cut",
        shortNameEs: "Super Duper Cut",
        date: "2018-08-07",
        outletEn: "Digital and Blu-ray (screened at San Diego Comic-Con 2018)",
        outletEs: "Digital y Blu-ray (proyectada en la San Diego Comic-Con 2018)",
        runtime: 134,
        runtimeLabelEn: "About 134 min, close to Leitch's first cut of around 2 h 12 min",
        runtimeLabelEs: "Unos 134 min, cerca del primer montaje de Leitch de unas 2 h 12 min",
        summaryEn: "Unrated extended edition, closer to the director's first cut.",
        summaryEs: "Edición extendida sin clasificación, más cercana al primer montaje del director.",
        changes: [
          {
            kind: "added",
            textEn: "A montage of Deadpool trying to end his life in different ways.",
            textEs: "Un montaje de Deadpool intentando quitarse la vida de distintas maneras.",
          },
          {
            kind: "extended",
            textEn: "A longer sequence at the X-Mansion.",
            textEs: "Una secuencia más larga en la mansión X.",
          },
          {
            kind: "replaced",
            textEn: "Alternate versions of jokes that were not chosen for the theatrical cut.",
            textEs: "Versiones alternativas de chistes que no se eligieron para la versión de cines.",
          },
          {
            kind: "added",
            credits: true,
            textEn: "Changed credits gags: Deadpool also saves Peter, references Wolverine's death in Logan, and the \"Baby Hitler\" gag is extended.",
            textEs: "Gags de créditos cambiados: Deadpool también salva a Peter, hace referencia a la muerte de Wolverine en Logan y el chiste de \"Baby Hitler\" es más largo.",
          },
        ],
        whereEn: "Blu-ray and digital purchase.",
        whereEs: "Blu-ray y compra digital.",
      },
      {
        id: "once-upon",
        kind: "alternate",
        nameEn: "Once Upon a Deadpool",
        nameEs: "Once Upon a Deadpool",
        date: "2018-12-12",
        outletEn: "Theaters (December 12-24, 2018); Blu-ray and digital in 2019",
        outletEs: "Cines (12 al 24 de diciembre de 2018); Blu-ray y digital en 2019",
        summaryEn:
          "A PG-13 re-edit framed as Deadpool telling the story to Fred Savage, parodying The Princess Bride. It softens the violence and language, and $1 per ticket went to a cancer charity.",
        summaryEs:
          "Un remontaje apto para mayores de 13 en el que Deadpool le cuenta la historia a Fred Savage, parodiando The Princess Bride. Suaviza la violencia y el lenguaje, y se donó 1 dólar por entrada a una campaña contra el cáncer.",
        changes: [
          {
            kind: "added",
            textEn: "New framing scenes with Fred Savage, shot in a single day by Leitch.",
            textEs: "Escenas nuevas con Fred Savage como hilo conductor, filmadas por Leitch en un solo día.",
          },
          {
            kind: "removed",
            textEn: "The most violent and explicit material is cut or softened.",
            textEs: "Se corta o suaviza el material más violento y explícito.",
          },
        ],
      },
    ],
    sources: [{ label: "Wikipedia: Deadpool 2", url: "https://en.wikipedia.org/wiki/Deadpool_2" }],
  },

  logan: {
    definitiveId: "theatrical",
    verdictEn:
      "The theatrical cut is the definitive one. Logan Noir tells exactly the same story in black and white: worth it only as an aesthetic experience.",
    verdictEs:
      "La versión de cines es la definitiva. Logan Noir cuenta exactamente la misma historia en blanco y negro: vale la pena solo como experiencia estética.",
    versions: [
      {
        id: "theatrical",
        kind: "theatrical",
        nameEn: "Theatrical cut",
        nameEs: "Versión de cines",
        date: "2017-03-03",
        outletEn: "Theaters",
        outletEs: "Cines",
        runtime: 137,
        summaryEn: "The original color release.",
        summaryEs: "El estreno original, a color.",
        whereEn: "Disney+.",
        whereEs: "Disney+.",
      },
      {
        id: "noir",
        kind: "alternate",
        nameEn: "Logan Noir",
        nameEs: "Logan Noir",
        date: "2017-05-16",
        outletEn: "Limited theatrical run; included in the digital and Blu-ray releases",
        outletEs: "Cines en temporada limitada; incluida en las ediciones digital y Blu-ray",
        runtime: 137,
        runtimeLabelEn: "Same runtime",
        runtimeLabelEs: "Misma duración",
        summaryEn: "James Mangold re-graded the film shot by shot in black and white, a nod to classic westerns and noir.",
        summaryEs: "James Mangold recorrigió la película plano a plano en blanco y negro, como guiño al western clásico y al cine negro.",
        changes: [
          {
            kind: "visual",
            textEn: "Black and white instead of color. No scenes are added or removed.",
            textEs: "Blanco y negro en vez de color. No se añade ni se quita ninguna escena.",
          },
        ],
        whereEn: "Digital purchase and Blu-ray.",
        whereEs: "Compra digital y Blu-ray.",
      },
    ],
    sources: [{ label: "Wikipedia: Logan", url: "https://en.wikipedia.org/wiki/Logan_(film)" }],
  },

  "x-men-origins-wolverine": {
    definitiveId: "theatrical",
    verdictEn:
      "There is only one cut of the film, but not everyone saw the same ending: director Gavin Hood hid different post-credits scenes in different theatrical prints. Most audiences saw Deadpool's tag; the Japanese bar scene, which points to The Wolverine (2013), ended up as a home video extra.",
    verdictEs:
      "Hay un solo montaje, pero no todos vieron el mismo final: el director Gavin Hood escondió escenas post-créditos distintas en distintas copias para cines. La mayoría vio la de Deadpool; la del bar en Japón, que apunta a The Wolverine (2013), quedó como extra de la edición doméstica.",
    versions: [
      {
        id: "theatrical",
        kind: "theatrical",
        nameEn: "Theatrical cut",
        nameEs: "Versión de cines",
        date: "2009-05-01",
        outletEn: "Theaters",
        outletEs: "Cines",
        runtime: 107,
        summaryEn: "The only cut of the film.",
        summaryEs: "El único montaje de la película.",
        whereEn: "Disney+.",
        whereEs: "Disney+.",
      },
      {
        id: "japan-tag",
        kind: "alternate",
        nameEn: "Alternate post-credits scene",
        nameEs: "Escena post-créditos alternativa",
        date: "2009-05-01",
        outletEn: "Some theatrical prints; later on DVD",
        outletEs: "Algunas copias para cines; luego en DVD",
        summaryEn: "The same film with a different scene after the credits.",
        summaryEs: "La misma película con otra escena después de los créditos.",
        changes: [
          {
            kind: "replaced",
            credits: true,
            textEn:
              "Logan drinks in a bar in Japan; when the bartender asks if he drinks to forget, he answers \"No. I'm drinking to remember.\"",
            textEs:
              "Logan bebe en un bar de Japón; cuando la cantinera le pregunta si bebe para olvidar, responde \"No. I'm drinking to remember\" (\"No. Bebo para recordar\").",
          },
        ],
      },
    ],
    sources: [
      { label: "IMDb: créditos alternativos", url: "https://www.imdb.com/title/tt0458525/crazycredits/" },
      {
        label: "Media Stinger: escenas tras los créditos",
        url: "https://mediastinger.com/x-men-origins-wolverine-2009-extra-scenes-after-the-credits/",
      },
    ],
  },

  "x-men": {
    definitiveId: "theatrical",
    verdictEn:
      "The theatrical cut is the only full version. The 2003 X-Men 1.5 DVD let you watch it with its deleted scenes reinserted, as an option, ahead of X2.",
    verdictEs:
      "La versión de cines es la única completa. El DVD X-Men 1.5 de 2003 permitía verla con sus escenas eliminadas reinsertadas, como opción, antes del estreno de X2.",
    versions: [
      {
        id: "theatrical",
        kind: "theatrical",
        nameEn: "Theatrical cut",
        nameEs: "Versión de cines",
        date: "2000-07-14",
        outletEn: "Theaters",
        outletEs: "Cines",
        runtime: 104,
        summaryEn: "The original release.",
        summaryEs: "El estreno original.",
        whereEn: "Disney+.",
        whereEs: "Disney+.",
      },
      {
        id: "x-men-1-5",
        kind: "alternate",
        nameEn: "X-Men 1.5",
        nameEs: "X-Men 1.5",
        date: "2003-02-11",
        outletEn: "Two-disc DVD",
        outletEs: "DVD de dos discos",
        summaryEn: "A special edition that could play the theatrical cut with the deleted scenes added in place.",
        summaryEs: "Una edición especial que podía reproducir la versión de cines con las escenas eliminadas insertadas en su lugar.",
        changes: [
          {
            kind: "added",
            textEn: "Optional deleted scenes, such as Storm teaching history, which underlines Magneto's plan as an echo of Constantine's conversion.",
            textEs: "Escenas eliminadas opcionales, como Storm dando una clase de historia que subraya el plan de Magneto como eco de la conversión de Constantino.",
          },
        ],
      },
    ],
    sources: [{ label: "Wikipedia: X-Men (2000)", url: "https://en.wikipedia.org/wiki/X-Men_(film)" }],
  },
};

/** Entradas cuyo contenido ya está dentro de la versión de otra película. */
export const versionCrossRefs: Record<string, VersionCrossRef> = {
  "one-shot-peters-to-do-list": {
    targetId: "spider-man-far-from-home",
    textEn:
      "This short is the extra footage of Spider-Man: Far From Home's 2019 extended cut. If you watch it here, you have already seen everything that version added.",
    textEs:
      "Este corto es el material extra de la versión extendida de Spider-Man: Far From Home de 2019. Si lo ves aquí, ya viste todo lo que esa versión añadía.",
  },
};

export function getDefinitiveVersion(entryId: string) {
  const data = filmVersions[entryId];
  if (!data) return null;
  return data.versions.find((version) => version.id === data.definitiveId) ?? null;
}

/** Escenas de una versión que ocurren después de otra entrada del timeline. */
export interface DisplacedScene {
  sourceEntryId: string;
  versionNameEn: string;
  versionNameEs: string;
  afterEntryId: string;
  textEn: string;
  textEs: string;
  noteEn?: string;
  noteEs?: string;
}

export const displacedScenes: DisplacedScene[] = Object.entries(filmVersions).flatMap(([entryId, data]) =>
  data.versions.flatMap((version) =>
    (version.changes ?? [])
      // Solo las escenas que caen DESPUÉS de su película en el timeline; el
      // final extendido de Encore (Loki) se queda dentro de Endgame.
      .filter((change) => change.happensAfterId && change.credits)
      .map((change) => ({
        sourceEntryId: entryId,
        versionNameEn: version.nameEn,
        versionNameEs: version.nameEs,
        afterEntryId: change.happensAfterId as string,
        textEn: change.textEn,
        textEs: change.textEs,
        noteEn: change.happensNoteEn,
        noteEs: change.happensNoteEs,
      })),
  ),
);
