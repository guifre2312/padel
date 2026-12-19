/* ==========================================================================
   Ripoll Pàdel Club · classes.js
   Pàgina de classes: horari amb filtre i sol·licitud de classe de prova.
   Depèn de dades.js (HORARI_CLASSES, NIVELLS)
   Índex: 0 Dependències · 1 Horari · 2 Classe de prova
   ========================================================================== */

/* 0. Dependències ---------------------------------------------------------- */
if (typeof HORARI_CLASSES === "undefined" || typeof NIVELLS === "undefined") {
  const e = document.getElementById("llista-horari");
  e.innerHTML = '<li class="buit">Falta actualitzar el fitxer js/dades.js. Substitueix-lo per la versió nova i recarrega la pàgina.</li>';
  throw new Error("classes.js: falta HORARI_CLASSES a dades.js");
}

/* 1. Horari ---------------------------------------------------------------- */
const llistaHorari = document.getElementById("llista-horari");

function pintaHorari(nivell) {
  const files = HORARI_CLASSES.filter((c) => nivell === "tots" || c.nivell === nivell);
  if (files.length === 0) {
    llistaHorari.innerHTML = '<li class="buit">No hi ha classes d’aquest nivell.</li>';
    return;
  }
  llistaHorari.innerHTML = files.map((c) => {
    const plena = c.lliures === 0;
    const places = plena ? "Grup ple" : `${c.lliures} ${c.lliures === 1 ? "plaça lliure" : "places lliures"}`;
    return `<li class="activitat">
      <span class="activitat__hora">${c.dia} ${c.hora}</span>
      <div>
        <div class="activitat__nom">Classe de ${NIVELLS[c.nivell].toLowerCase()}</div>
        <div class="activitat__info">Amb ${c.entrenador}, 60 minuts,
          <span class="${c.lliures <= 1 ? "activitat__places--poques" : ""}">${places}</span></div>
      </div>
      <a href="#prova">${plena ? "Llista d’espera" : "Apunta’t"}</a>
    </li>`;
  }).join("");
}

document.querySelectorAll(".filtre").forEach((boto) => {
  boto.addEventListener("click", () => {
    document.querySelectorAll(".filtre").forEach((b) => b.setAttribute("aria-pressed", "false"));
    boto.setAttribute("aria-pressed", "true");
    pintaHorari(boto.dataset.nivell);
  });
});

pintaHorari("tots");

/* 2. Classe de prova ------------------------------------------------------- */
const formProva = document.getElementById("form-prova");
const errorProva = document.getElementById("error-prova");
const missatgeProva = document.getElementById("missatge-prova");

function mostraErrorProva(text) {
  missatgeProva.hidden = true;
  errorProva.textContent = text;
  errorProva.hidden = false;
}

formProva.addEventListener("submit", (e) => {
  e.preventDefault();
  errorProva.hidden = true;

  const nom = document.getElementById("p-nom").value.trim();
  const correu = document.getElementById("p-correu").value.trim();
  if (nom.length < 2) return mostraErrorProva("Escriu el teu nom i cognoms.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(correu)) return mostraErrorProva("Escriu un correu electrònic vàlid.");
  if (!document.getElementById("p-privacitat").checked) return mostraErrorProva("Cal acceptar la política de privacitat.");

  const sol = {
    nom, correu,
    nivell: document.getElementById("p-nivell").value,
    dia: document.getElementById("p-dia").value,
    creada: new Date().toISOString()
  };
  try {
    const llista = JSON.parse(localStorage.getItem("ripoll_proves")) || [];
    llista.push(sol);
    localStorage.setItem("ripoll_proves", JSON.stringify(llista));
  } catch (err) { /* mode privat: no es pot desar, però el missatge es mostra igualment */ }

  missatgeProva.textContent = `Gràcies, ${nom.split(" ")[0]}! Hem rebut la teva sol·licitud per a un ${sol.dia.toLowerCase()} (nivell: ${sol.nivell.toLowerCase()}). Et respondríem al correu ${correu}. (Simulació: no s’ha enviat cap correu.)`;
  missatgeProva.hidden = false;
  formProva.reset();
});