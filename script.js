// Aggiorna l'anno nel footer in automatico
document.getElementById("anno").textContent = new Date().getFullYear();

// Evidenzia nel menu la sezione che stai guardando
const sezioni = document.querySelectorAll("main section[id]");
const link = document.querySelectorAll(".site-header nav a");

const osservatore = new IntersectionObserver(
  (voci) => {
    voci.forEach((voce) => {
      if (voce.isIntersecting) {
        link.forEach((a) => {
          a.classList.toggle("attivo", a.getAttribute("href") === "#" + voce.target.id);
        });
      }
    });
  },
  { rootMargin: "-40% 0px -55% 0px" }
);

sezioni.forEach((s) => osservatore.observe(s));
