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
    descrizione: `Puntasecca su plexiglass.
35 x 50 cm.
205 x 295 mm.

Qui puoi aggiungere tutte le altre note che vuoi: contesto, riferimenti, esposizioni.`,
  },
  {
    titolo: "Correlazione Domestica",
    anno: 2024,
    categorie: ["calcografia"],
    foto: [
      "immagini/correlazionedomestica/1.jpg",
      "immagini/correlazionedomestica/2.jpg",
    ],
    descrizione: `Acquaforte, acquatinta e maniera a zucchero su zinco.
50 x 35 cm.
285 x 195 mm.

Qui puoi aggiungere tutte le altre note che vuoi: contesto, riferimenti, esposizioni.`,
  },
  {
    titolo: "Titolo opera tre",
    anno: 2023,
    categorie: ["progetti editoriali"],
    foto: [
      "immagini/esempio/verticale.svg",
      "immagini/esempio/orizzontale.svg",
      "immagini/esempio/orizzontale.svg",
    ],
    descrizione: `Libro d'artista, 48 pagine.
Formato chiuso: 21 × 28 cm
Stampa offset, rilegatura cucita a filo.
Tiratura: 100 copie.`,
  },
  {
    titolo: "Incrinatura, indagine sull'egoismo",
    anno: 2023,
    categorie: ["installazioni"],
    foto: [
      "immagini/incrinatura/1.jpg",
      "immagini/incrinatura/2.jpg",
      "immagini/incrinatura/3.jpg"
    ],
    descrizione: `Barattolo con carota in alcool,
    barattolo con carota in resina cristallo,
    scatola in legno,
    taccuino di ricerca.`,
  },
  {
    titolo: "Combustione Minerale",
    anno: 2026,
    categorie: ["installazioni"],
    foto: [
      "immagini/combustioneminerale/1.jpg",
      "immagini/combustioneminerale/2.jpg",
      "immagini/combustioneminerale/3.jpg"
    ],
    descrizione: `Acquaforte, ceramolle e puntasecca su zinco,
    leporello "Voglio Dar Fuoro Alle Mie Radici",
    calcogarfia e serigrafia,
    chiuso 25 x 33 cm. aperto 250 x 33 cm.`,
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
    descrizione: `Animazione su carta, tecnica mista
     4'30".`,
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
    descrizione: `Animazione su carta, tecnica mista
     0'59".`,
  },
];
