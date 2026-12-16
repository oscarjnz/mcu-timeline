import type { PromoVideo } from "@/types/timeline";

/**
 * Material promocional oficial por entrada (clave = id de `timeline.ts`).
 *
 * Criterio: solo piezas oficiales de la campaña (Marvel Entertainment, Disney+,
 * Marvel India, MLB como socio oficial, Disney Korea). Cada `youtubeId` se
 * verificó con el oEmbed de YouTube (título y canal) y la fecha con el
 * `uploadDate` de la página del video, el 16 de diciembre de 2026. Las piezas
 * que nunca se subieron a YouTube quedan sin `youtubeId` y, si existe, con el
 * enlace a la publicación original en `url`.
 *
 * Las notas describen QUÉ es cada pieza, nunca la trama: el modal muestra todo
 * esto oculto por defecto y el usuario pidió no meter spoilers de Doomsday
 * hasta varios meses después del estreno.
 */
export const promoMaterial: Record<string, PromoVideo[]> = {
  "avengers-doomsday": [
    {
      kind: "promo",
      title: "Avengers: Doomsday | Cast Announce",
      date: "2025-03-26",
      youtubeId: "Iy7k3aJS0Fw",
      channel: "Marvel Entertainment",
      noteEn:
        "The livestream that revealed the cast one chair at a time, ending on Robert Downey Jr. as Doctor Doom. No footage from the film.",
      noteEs:
        "La transmisión que reveló el elenco silla por silla, terminando con Robert Downey Jr. como Doctor Doom. No tiene imágenes de la película.",
    },
    {
      kind: "promo",
      title: "AVENGERS: DOOMSDAY CLOCK",
      date: "2025-12-15",
      youtubeId: "f17J3AXVK5w",
      channel: "Marvel Entertainment",
      noteEn:
        "Livestream of the countdown clock to release day, the motif that appears in every teaser and trailer.",
      noteEs:
        "Transmisión del reloj con la cuenta regresiva al día del estreno, el motivo que aparece en todos los teasers y tráileres.",
    },
    {
      kind: "teaser",
      title: "Steve Rogers Will Return",
      date: "2025-12-23",
      youtubeId: "UiMg566PREA",
      channel: "Marvel Entertainment",
      noteEn:
        "First teaser, shown first in theaters before Avatar: Fire and Ash. Confirms Chris Evans' return as Steve Rogers.",
      noteEs:
        "Primer teaser, estrenado primero en cines antes de Avatar: Fire and Ash. Confirma el regreso de Chris Evans como Steve Rogers.",
    },
    {
      kind: "teaser",
      title: "Thor Will Return",
      date: "2025-12-30",
      youtubeId: "1clWprLC5Ak",
      channel: "Marvel Entertainment",
      noteEn: "Second teaser, centered on Thor.",
      noteEs: "Segundo teaser, centrado en Thor.",
    },
    {
      kind: "teaser",
      title: "The X-Men Will Return",
      date: "2026-01-06",
      youtubeId: "kH1XlwHQv9o",
      channel: "Marvel Entertainment",
      noteEn: "Third teaser, with the return of the Fox X-Men cast (Earth-10005).",
      noteEs: "Tercer teaser, con el regreso del elenco de X-Men de Fox (Earth-10005).",
    },
    {
      kind: "teaser",
      title: "Avengers: Doomsday | Only in Theaters December 18, 2026",
      date: "2026-01-13",
      youtubeId: "399Ez7WHK5s",
      channel: "Marvel Entertainment",
      noteEn: "Fourth teaser, set in Wakanda, with the Fantastic Four.",
      noteEs: "Cuarto teaser, ambientado en Wakanda, con los Fantastic Four.",
    },
    {
      kind: "trailer",
      title: "Avengers: Doomsday | Official Trailer",
      date: "2026-07-20",
      youtubeId: "irVNGjRFZGk",
      channel: "Marvel Entertainment",
      noteEn:
        "First full trailer, shown at CinemaCon in April and released online in July. Doom's first on-screen appearance.",
      noteEs:
        "Primer tráiler completo, presentado en CinemaCon en abril y publicado en internet en julio. La primera aparición de Doom en pantalla.",
    },
    {
      kind: "special-look",
      title: "Avengers: Doomsday | Special Look",
      date: "2026-08-14",
      youtubeId: "X1aFkAkFASk",
      channel: "Marvel Entertainment",
      noteEn:
        "The special look focused on Doom, first shown in Hall H at San Diego Comic-Con and released at D23.",
      noteEs:
        "El avance especial centrado en Doom, mostrado primero en el Hall H de San Diego Comic-Con y publicado en D23.",
    },
    {
      kind: "promo",
      title: "LEGO Official Trailer Recreation",
      date: "2026-08-24",
      youtubeId: "e4-Xhgm8qCw",
      channel: "Marvel Entertainment",
      noteEn: "The official trailer remade brick by brick to launch the LEGO sets.",
      noteEs: "El tráiler oficial rehecho pieza por pieza para lanzar los sets de LEGO.",
    },
    {
      kind: "teaser",
      title: "100-day countdown teaser",
      date: "2026-09-09",
      channel: "Marvel (Instagram)",
      noteEn:
        "Recut of earlier footage for the 100-day mark. Posted only on Marvel's regional Instagram accounts, never on YouTube.",
      noteEs:
        "Remontaje de imágenes ya vistas para la marca de los 100 días. Solo se publicó en las cuentas regionales de Marvel en Instagram, nunca en YouTube.",
    },
    {
      kind: "teaser",
      title: "Sneak peek after Avengers Endgame: Encore",
      date: "2026-09-25",
      channel: "Theaters only",
      noteEn:
        "Exclusive footage shown after the Endgame re-release, longer in IMAX and Infinity Vision. Never posted online.",
      noteEs:
        "Avance exclusivo que se proyectó después del reestreno de Endgame, más largo en IMAX e Infinity Vision. Nunca se publicó en internet.",
    },
    {
      kind: "promo",
      title: "Avengers: Doomsday | Silence Your Phones",
      date: "2026-09-28",
      youtubeId: "nxDMRvDr4AQ",
      channel: "Marvel Entertainment",
      noteEn: "Theater etiquette spot with the cast playing an annoyed audience.",
      noteEs: "Aviso para apagar el celular en el cine, con el elenco haciendo de público molesto.",
    },
    {
      kind: "tv-spot",
      title: "MLB Crosses Over Into Avengers: Doomsday",
      date: "2026-10-23",
      youtubeId: "oLJFJSNFklU",
      channel: "MLB",
      noteEn: "Preview aired during the World Series broadcast on FOX.",
      noteEs: "Avance emitido durante la transmisión de la Serie Mundial en FOX.",
    },
    {
      kind: "tv-spot",
      title: "Avengers: Doomsday | In Theaters December 18",
      date: "2026-10-24",
      youtubeId: "UfNu7pcR0e8",
      channel: "Marvel Entertainment",
      noteEn: "First official 30-second TV spot.",
      noteEs: "Primer spot de TV oficial, de 30 segundos.",
    },
    {
      kind: "promo",
      title: "Happy Diwali | Avengers: Doomsday Releasing on 17th December in India",
      date: "2026-10-27",
      youtubeId: "nJO743QLtog",
      channel: "Marvel India",
      noteEn: "Diwali greeting from Robert Downey Jr. and Chris Evans.",
      noteEs: "Saludo de Diwali de Robert Downey Jr. y Chris Evans.",
    },
    {
      kind: "special-look",
      title: "Avengers: Doomsday | Special Look | In Cinemas December 17",
      date: "2026-10-28",
      youtubeId: "x_MXZBmKJ4Y",
      channel: "Marvel India",
      noteEn: "Special look released by Marvel India (also in Hindi, Tamil and Telugu).",
      noteEs: "Avance especial publicado por Marvel India (también en hindi, tamil y telugu).",
    },
    {
      kind: "promo",
      title: "Avengers: Doomsday | Popcorn Bucket",
      date: "2026-10-29",
      youtubeId: "zT2M2RExsHk",
      channel: "Marvel Entertainment",
      noteEn: "Short promo for the theater popcorn buckets.",
      noteEs: "Promo corta de los baldes de palomitas de los cines.",
    },
    {
      kind: "promo",
      title: "Countdown to Avengers: Doomsday | Return to the Universe on Disney+",
      date: "2026-11-11",
      youtubeId: "3pnpz8SqRI8",
      channel: "Disney+",
      noteEn: "Disney+ promo for the Countdown to Doomsday collection, built from earlier MCU titles.",
      noteEs: "Promo de Disney+ de la colección Countdown to Doomsday, armada con títulos anteriores del UCM.",
    },
    {
      kind: "promo",
      title: "Countdown to Avengers: Doomsday | Every Moment on Disney+",
      date: "2026-11-13",
      youtubeId: "Kl7nG1nD0mk",
      channel: "Marvel Entertainment",
      noteEn: "Second library-footage reel for the Disney+ collection.",
      noteEs: "Segundo montaje con escenas del catálogo para la colección de Disney+.",
    },
    {
      kind: "featurette",
      title: "Avengers: Doomsday | The Return",
      date: "2026-11-18",
      youtubeId: "Fg0jyss_YnU",
      channel: "Marvel Entertainment",
      noteEn: "Featurette: Robert Downey Jr. on coming back to Marvel, with behind-the-scenes footage.",
      noteEs: "Featurette: Robert Downey Jr. habla de su regreso a Marvel, con imágenes detrás de cámaras.",
    },
    {
      kind: "trailer",
      title: "Avengers: Doomsday | Final Trailer",
      date: "2026-11-23",
      youtubeId: "Wb8Tq_HD4E8",
      channel: "Marvel Entertainment",
      noteEn: "Second and final full trailer.",
      noteEs: "Segundo y último tráiler completo.",
    },
    {
      kind: "teaser",
      title: "International teaser (Disney Korea)",
      date: "2026-11-24",
      channel: "Disney Korea (X)",
      url: "https://x.com/DisneyMovieKr/status/2125363841663947108",
      noteEn: "30-second international teaser posted on X by Disney Korea.",
      noteEs: "Teaser internacional de 30 segundos publicado en X por Disney Korea.",
    },
    {
      kind: "tv-spot",
      title: "Avengers: Doomsday | In Theaters December 18",
      date: "2026-12-07",
      youtubeId: "iUmHyeNfcXo",
      channel: "Marvel Entertainment",
      noteEn: "60-second TV spot released the week before release.",
      noteEs: "Spot de TV de 60 segundos publicado la semana previa al estreno.",
    },
    {
      kind: "clip",
      title: "Avengers: Doomsday | Official Clip \"We've Got Trust Issues\"",
      date: "2026-12-08",
      youtubeId: "qfp8ZMglYvQ",
      channel: "Marvel Entertainment",
      noteEn: "A full scene taken from the film (49 seconds). Skip it if you want to go in blind.",
      noteEs: "Una escena completa sacada de la película (49 segundos). Sáltala si quieres verla sin saber nada.",
    },
    {
      kind: "event",
      title: "AVENGERS: DOOMSDAY WORLD PREMIERE RED CARPET",
      date: "2026-12-14",
      youtubeId: "Dj0l04Qd2Qc",
      channel: "Marvel Entertainment",
      noteEn: "Full livestream of the world premiere red carpet at the Intuit Dome in Los Angeles.",
      noteEs: "Transmisión completa de la alfombra roja de la premier mundial en el Intuit Dome de Los Ángeles.",
    },
  ],
};
