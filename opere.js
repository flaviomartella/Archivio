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
  "progetto editoriale",
  "stampa fotografica",
  "foto",
  "installazione",
  "video",
];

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
    titolo: "Titolo opera due",
    anno: 2023,
    categorie: ["stampa fotografica", "foto"],
    foto: [
      "immagini/esempio/orizzontale.svg",
      "immagini/esempio/verticale.svg",
    ],
    descrizione: `Stampa ai pigmenti su carta baritata.
Formato: 40 × 60 cm
Edizione di 5 esemplari + 2 prove d'autore.`,
  },
  {
    titolo: "Titolo opera tre",
    anno: 2023,
    categorie: ["progetto editoriale"],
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
    categorie: ["installazione"],
    foto: [
      "immagini/incrinatura/1.jpg",
      "immagini/incrinatura/2.jpg",
      "immagini/incrinatura/3.jpg"
    ],
    descrizione: `Installazione: barattolo con carota in alcool; barattolo con carota in resina cristallo, scatola in legno, taqquino di ricerca.
  },
  {
    titolo: "Contatto",
    anno: 2024,
    categorie: ["video"],
    foto: ["immagini/contatto/1.jpg"],
    video: "https://youtu.be/FLuGs726uXk",
    descrizione: `Animazione su carta, tecnica mista
     4'30".`,
  },

  /* Esempio di opera con video YouTube (non in elenco): togli i simboli di commento per usarla.
  {
    titolo: "Titolo video",
    anno: 2024,
    categorie: ["video"],
    foto: ["immagini/titolo-video/copertina.jpg"],
    video: "ID_DEL_VIDEO",
    descrizione: `Durata: 4'30"
Formato: HD, colore, audio stereo.`,
  },
  */
];
