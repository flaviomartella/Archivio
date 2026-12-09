/*
  QUI INSERISCI LE TUE OPERE. È l'unico file da modificare per aggiornare il portfolio.

  Per ogni opera copia un blocco { ... } e cambia i dati:
    titolo       il titolo dell'opera
    anno         l'anno
    categorie    una o più categorie, scritte ESATTAMENTE come nell'elenco CATEGORIE qui sotto
    foto         le immagini; la PRIMA è quella che si vede nella griglia
    video        (facoltativo) l'ID del video YouTube, cioè la parte dopo "v=" nel link
    descrizione  testo libero: descrizione tecnica e altro. Le righe a capo vengono rispettate.
    alt          (facoltativo) breve descrizione dell'immagine per chi non può vederla

  Dove mettere le immagini: crea una cartella per opera dentro "immagini", per esempio
    immagini/nome-opera/1.jpg
    immagini/nome-opera/2.jpg
  Consiglio: JPG, lato lungo circa 1800 px, peso sotto i 400 KB ciascuna.
  Attenzione ai nomi: maiuscole e minuscole contano, evita spazi e accenti.
*/

const CATEGORIE = [
  "calcografia",
  "progetti editoriali",
  "foto",
  "installazioni",
  "video",
];

// Testo della voce che mostra tutte le opere (nel menu a tendina). Cambialo come preferisci:
// per esempio "tutto", "tutte le opere", "archivio completo".
const ETICHETTA_TUTTE = "tutte le opere";

// Nome al SINGOLARE mostrato nella scheda dell'opera (i filtri usano il plurale qui sopra).
// Se una categoria non è in questo elenco, nella scheda resta scritta com'è.
const NOME_SINGOLARE = {
  "progetti editoriali": "progetto editoriale",
  "installazioni": "installazione",
};

const OPERE = [
  {
    titolo: "Circuito Chiuso",
    anno: 2023,
    categorie: ["calcografia"],
    foto: [
      "immagini/circuitochiuso/1.jpg",
      "immagini/circuitochiuso/2.jpg",
    ],
    descrizione: `puntasecca su plexiglass
35 x 50 cm
205 x 295 mm`,
  },
  {
    titolo: "Circoscritto",
    anno: 2024,
    categorie: ["calcografia"],
    foto: [
      "immagini/circoscritto/1.jpg",
      "immagini/circoscritto/2.jpg",
      "immagini/circoscritto/3.jpg",
    ],
    descrizione: `puntasecca su zinco
50 x 35 cm
190 x 140 mm`,
  },
  {
    titolo: "Correlazione Domestica",
    anno: 2024,
    categorie: ["calcografia"],
    foto: [
      "immagini/correlazionedomestica/1.jpg",
      "immagini/correlazionedomestica/2.jpg",
    ],
    descrizione: `acquaforte, acquatinta e maniera a zucchero su zinco
50 x 35 cm
285 x 195 mm`,
  },
  {
    titolo: "Accumulo Su Cenere",
    anno: 2023,
    categorie: ["calcografia"],
    foto: [
      "immagini/accumulosucenere/1.jpg",
      "immagini/accumulosucenere/2.jpg",
      "immagini/accumulosucenere/3.jpg",
    ],
    descrizione: `puntasecca su zinco
50 x 35 cm
190 x 140 mm`,
  },
  {
    titolo: "Contrazione",
    anno: 2025,
    categorie: ["calcografia"],
    foto: [
      "immagini/contrazione/1.jpg",
      "immagini/contrazione/2.jpg",
    ],
    descrizione: `monotipo affumicato su rame
50 x 35 cm
285 x 195 mm`,
  },
  {
    titolo: "La Casa Della Grancetta",
    anno: 2026,
    categorie: ["progetti editoriali"],
    foto: [
      "immagini/microfanzine/1.jpg",
      "immagini/microfanzine/2.jpg",
      "immagini/microfanzine/3.jpg",
    ],
    descrizione: `microfanzine per "Casa della Grancetta"
    co-created w/ Giacomo Di Lenardo
    risograph su carta Hahnemühle
chiuso 7 x 9 cm aperto 21 x 28 cm
20 esemplari`,
  },
  {
    titolo: "Incrinatura, indagine sull'egoismo",
    anno: 2023,
    categorie: ["installazioni"],
    foto: [
      "immagini/incrinatura/1.jpg",
      "immagini/incrinatura/2.jpg",
      "immagini/incrinatura/3.jpg",
    ],
    descrizione: `barattolo con carota in alcool
    barattolo con carota in resina cristallo
    scatola in legno
    taccuino di ricerca`,
  },
  {
    titolo: "Combustione Minerale",
    anno: 2026,
    categorie: ["installazioni"],
    foto: [
      "immagini/combustioneminerale/1.jpg",
      "immagini/combustioneminerale/2.jpg",
      "immagini/combustioneminerale/3.jpg",
    ],
    descrizione: `acquaforte, ceramolle e puntasecca su zinco
    leporello "Voglio Dar Fuoco Alle Mie Radici"
    calcografia e serigrafia
    chiuso 25 x 33 cm aperto 250 x 33 cm`,
  },
  {
    titolo: "Ipotesi Per Nuove Coordinate",
    anno: 2026,
    categorie: ["installazioni"],
    foto: [
      "immagini/ipotesi/1.jpg",
      "immagini/ipotesi/2.jpg",
      "immagini/ipotesi/3.jpg",
    ],
    descrizione: `carta veronesi 47,5 x 33 cm
    barattolo di vetro con acqua salata e collage su carta
    grafite su velina 140 x 100 cm`,
  },
  {
    titolo: "Contatto",
    anno: 2024,
    categorie: ["video"],
    foto: [
      "immagini/contatto/1.jpg",
      "immagini/contatto/2.jpg",
    ],
    video: "FLuGs726uXk",
    descrizione: `animazione su carta
    tecnica mista
     4'30"`,
  },
  {
    titolo: "Autoritratto, deposizione",
    anno: 2024,
    categorie: ["video"],
    foto: [
      "immagini/autoritrattodeposizione/1.jpg",
      "immagini/autoritrattodeposizione/2.jpg",
    ],
    video: "5iiZoGY-9Ok",
    descrizione: `animazione su carta
    tecnica mista
     0'59"`,
  },
  {
    titolo: "Assordante Riposo",
    anno: 2026,
    categorie: ["video"],
    foto: [
      "immagini/assordanteriposo/1.jpg",
      "immagini/assordanteriposo/2.jpg",
    ],
    video: "c8LU7JP9eLY",
    descrizione: `video-animazione
    tecnica mista
    co-created w/ Giacomo Di Lenardo
     2'12"`,
  },
];
