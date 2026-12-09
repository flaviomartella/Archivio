// Costruisce filtri, griglia e scheda a partire dai dati in opere.js.
// Normalmente non serve modificare questo file.

const elGriglia = document.getElementById("griglia");
const elFiltri = document.getElementById("filtri");
const elVuoto = document.getElementById("vuoto");
const scheda = document.getElementById("scheda");
const elTitolo = document.getElementById("scheda-titolo");
const elMeta = document.getElementById("scheda-meta");
const elDescrizione = document.getElementById("scheda-descrizione");
const elFoto = document.getElementById("scheda-foto");
const elMiniature = document.getElementById("scheda-miniature");
let bersagli = []; // i blocchi (video e foto) della scheda aperta

function crea(tag, attributi = {}, testo) {
  const nodo = document.createElement(tag);
  for (const [nome, valore] of Object.entries(attributi)) nodo.setAttribute(nome, valore);
  if (testo !== undefined) nodo.textContent = testo;
  return nodo;
}

/* Filtri: menu a tendina */
const elFiltroBottone = document.getElementById("filtro-bottone");
const elFiltroCorrente = document.getElementById("filtro-corrente");
let categoriaAttiva = "tutti";
const etichettaTutte = typeof ETICHETTA_TUTTE === "undefined" ? "tutte le opere" : ETICHETTA_TUTTE;
const nomeVoce = (categoria) => (categoria === "tutti" ? etichettaTutte : categoria);
elFiltroCorrente.textContent = nomeVoce(categoriaAttiva);

function apriMenu(aperto) {
  elFiltri.hidden = !aperto;
  elFiltroBottone.setAttribute("aria-expanded", aperto);
}

["tutti", ...CATEGORIE].forEach((categoria) => {
  const voce = crea("button", { type: "button", "aria-pressed": categoria === categoriaAttiva }, nomeVoce(categoria));
  voce.addEventListener("click", () => {
    categoriaAttiva = categoria;
    elFiltroCorrente.textContent = nomeVoce(categoria);
    elFiltri.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", b === voce));
    applicaFiltro();
    apriMenu(false);
    elFiltroBottone.focus();
  });
  elFiltri.append(voce);
});

elFiltroBottone.addEventListener("click", () => apriMenu(elFiltri.hidden));

// Si chiude cliccando fuori o premendo Esc
document.addEventListener("click", (evento) => {
  if (!elFiltri.hidden && !evento.target.closest(".filtro")) apriMenu(false);
});

document.addEventListener("keydown", (evento) => {
  if (evento.key === "Escape" && !elFiltri.hidden) {
    apriMenu(false);
    elFiltroBottone.focus();
  }
});

/* Griglia: opere ordinate per anno, dalla più recente.
   A parità di anno restano nell'ordine in cui le scrivi in opere.js. */
const opereOrdinate = [...OPERE].sort((a, b) => b.anno - a.anno);

const voci = opereOrdinate.map((opera) => {
  const voce = crea("li");
  const bottone = crea("button", { type: "button", class: "opera", "aria-haspopup": "dialog" });

  const copertina = opera.foto && opera.foto[0];
  if (copertina) {
    bottone.append(crea("img", { src: copertina, alt: opera.alt || "", decoding: "async" }));
  }

  const didascalia = crea("span", { class: "didascalia" });
  didascalia.append(crea("span", { class: "titolo" }, opera.titolo), crea("span", { class: "anno" }, opera.anno));
  bottone.append(didascalia);

  bottone.addEventListener("click", () => apri(opera));
  voce.append(bottone);
  elGriglia.append(voce);
  return { opera, voce };
});

function applicaFiltro() {
  let visibili = 0;
  voci.forEach(({ opera, voce }) => {
    const mostra = categoriaAttiva === "tutti" || opera.categorie.includes(categoriaAttiva);
    voce.hidden = !mostra;
    if (mostra) visibili++;
  });
  elVuoto.hidden = visibili > 0;
}

/* Scheda dell'opera */
function apri(opera) {
  elTitolo.textContent = opera.titolo;
  const singolare = typeof NOME_SINGOLARE === "undefined" ? {} : NOME_SINGOLARE;
  const nomiCategorie = opera.categorie.map((c) => singolare[c] || c).join(", ");
  elMeta.textContent = [opera.anno, nomiCategorie].join("\n");
  elDescrizione.textContent = opera.descrizione || "";
  elFoto.replaceChildren();

  if (opera.video) {
    const riquadro = crea("div", { class: "video" });
    riquadro.append(crea("iframe", {
      src: "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(opera.video),
      title: "Video: " + opera.titolo,
      allow: "fullscreen; picture-in-picture",
      allowfullscreen: "",
      loading: "lazy",
      referrerpolicy: "strict-origin-when-cross-origin",
    }));
    elFoto.append(riquadro);
  }

  (opera.foto || []).forEach((percorso, i) => {
    const descrizioneFoto = opera.alt || opera.titolo + ", foto " + (i + 1);
    const bottone = crea("button", { type: "button", class: "foto-zoom", "aria-label": "Ingrandisci: " + descrizioneFoto });
    bottone.append(crea("img", { src: percorso, alt: "", loading: "lazy", decoding: "async" }));
    bottone.addEventListener("click", () => apriZoom(percorso, descrizioneFoto));
    elFoto.append(bottone);
  });

  creaMiniature(opera);

  scheda.showModal();
  scheda.scrollTop = 0;
  aggiornaMiniatura();
}

/* Miniature: un clic porta direttamente alla foto (o al video) */
function creaMiniature(opera) {
  elMiniature.replaceChildren();
  bersagli = Array.from(elFoto.children);
  elMiniature.hidden = bersagli.length < 2; // con una sola foto non servono
  const scarto = opera.video ? 1 : 0;
  const movimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";

  bersagli.forEach((bersaglio, i) => {
    const mini = crea("button", { type: "button", class: "mini" });
    if (opera.video && i === 0) {
      mini.classList.add("mini-video");
      mini.textContent = "video";
      mini.setAttribute("aria-label", "Vai al video");
    } else {
      mini.setAttribute("aria-label", "Vai alla foto " + (i - scarto + 1));
      mini.append(crea("img", { src: opera.foto[i - scarto], alt: "", loading: "lazy", decoding: "async" }));
    }
    mini.addEventListener("click", () => bersaglio.scrollIntoView({ behavior: movimento, block: "start" }));
    elMiniature.append(mini);
  });
}

// Evidenzia la miniatura della foto che stai guardando
function aggiornaMiniatura() {
  if (!bersagli.length) return;
  const riquadro = scheda.getBoundingClientRect();
  const soglia = riquadro.top + riquadro.height * 0.4;
  let attiva = 0;
  bersagli.forEach((b, i) => {
    if (b.getBoundingClientRect().top <= soglia) attiva = i;
  });
  const inFondo = scheda.scrollTop + scheda.clientHeight >= scheda.scrollHeight - 2;
  if (inFondo && scheda.scrollHeight > scheda.clientHeight + 2) attiva = bersagli.length - 1;
  Array.from(elMiniature.children).forEach((m, i) => {
    m.setAttribute("aria-current", i === attiva ? "true" : "false");
  });
}

scheda.addEventListener("scroll", aggiornaMiniatura, { passive: true });

document.getElementById("chiudi").addEventListener("click", () => scheda.close());

// Clic sullo sfondo scuro: chiude la scheda
scheda.addEventListener("click", (evento) => {
  if (evento.target === scheda) scheda.close();
});

// Alla chiusura svuota la scheda (ferma anche l'eventuale video)
scheda.addEventListener("close", () => {
  elFoto.replaceChildren();
  elMiniature.replaceChildren();
  bersagli = [];
});

/* Foto a tutto schermo: clic ovunque (o Esc) per chiudere */
const zoom = document.getElementById("zoom");
const zoomImg = document.getElementById("zoom-img");

function apriZoom(percorso, descrizioneFoto) {
  zoomImg.src = percorso;
  zoomImg.alt = descrizioneFoto;
  zoom.showModal();
}

zoom.addEventListener("click", () => zoom.close());
zoom.addEventListener("close", () => zoomImg.removeAttribute("src"));
