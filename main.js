/* ==========================================================================
   Ripoll Pàdel Club · main.js
   Depèn de js/dades.js (AMERICANES, NIVELLS)
   Només portada. El menú i el peu són a comu.js. Índex: Americanes, Rànquing, Opinions, Vídeo de fons
   ========================================================================== */

/* 2. Americanes amb filtre per nivell ------------------------------------- */
const llista = document.getElementById("llista-americanes");

function pintaAmericanes(nivell) {
  const filtrades = AMERICANES.filter((a) => nivell === "tots" || a.nivell === nivell);
  llista.innerHTML = "";

  if (filtrades.length === 0) {
    llista.innerHTML = '<li class="buit">No hi ha americanes d’aquest nivell aquesta setmana.</li>';
    return;
  }

  filtrades.forEach((a) => {
    const lliures = a.places - a.inscrits;
    const classePlaces = lliures <= 4 ? "activitat__places--poques" : "";
    const li = document.createElement("li");
    li.className = "activitat";
    li.innerHTML = `
      <span class="activitat__hora">${a.dia} ${a.hora}</span>
      <div>
        <div class="activitat__nom">${a.nom}</div>
        <div class="activitat__info">
          ${NIVELLS[a.nivell]}, ${a.preu} € per persona,
          <span class="${classePlaces}">${lliures} places lliures</span>
        </div>
      </div>
      <a href="americanes.html">Apunta’t</a>`;
    llista.appendChild(li);
  });
}

document.querySelectorAll(".filtre").forEach((boto) => {
  boto.addEventListener("click", () => {
    document.querySelectorAll(".filtre").forEach((b) => b.setAttribute("aria-pressed", "false"));
    boto.setAttribute("aria-pressed", "true");
    pintaAmericanes(boto.dataset.nivell);
  });
});

pintaAmericanes("tots");

/* 3. Rànquing del torneig d'estiu ---------------------------------------- */
const cosRanquing = document.getElementById("cos-ranquing");

function pintaRanquing(categoria) {
  const files = [...RANQUING[categoria]].sort((a, b) => b.punts - a.punts);
  cosRanquing.innerHTML = files.map((f, i) => `
    <tr class="${i === 0 ? "ranquing__lider" : ""}">
      <td class="ranquing__pos">${i + 1}</td>
      <td class="ranquing__parella">${f.parella}</td>
      <td>${f.pj}</td><td>${f.pg}</td><td>${f.pp}</td>
      <td class="ranquing__punts">${f.punts}</td>
    </tr>`).join("");
}

document.querySelectorAll(".filtre--ranquing").forEach((boto) => {
  boto.addEventListener("click", () => {
    document.querySelectorAll(".filtre--ranquing").forEach((b) => b.setAttribute("aria-pressed", "false"));
    boto.setAttribute("aria-pressed", "true");
    pintaRanquing(boto.dataset.cat);
  });
});

pintaRanquing("mixta");

// Cinta superior: tres primeres parelles de cada categoria, en bucle continu
const pistaCinta = document.getElementById("cinta-pista");
const NOMS_CAT = { mixta: "Mixta", masculina: "Masculina", femenina: "Femenina" };

function grupCinta(ocult) {
  let items = "";
  Object.keys(RANQUING).forEach((cat) => {
    [...RANQUING[cat]].sort((a, b) => b.punts - a.punts).slice(0, 3).forEach((f, i) => {
      items += `<li class="cinta__item cinta__item--${i + 1}">
        <span class="cinta__pos">${i + 1}</span>
        <span><strong>${f.parella}</strong><small>${NOMS_CAT[cat]}, ${f.punts} punts</small></span>
      </li>`;
    });
  });
  return `<ul class="cinta__grup"${ocult ? ' aria-hidden="true"' : ""}>${items}</ul>`;
}
if (pistaCinta) pistaCinta.innerHTML = grupCinta(false) + grupCinta(true);


/* 3b. Opinions dels socis ------------------------------------------------- */
const llistaOpinions = document.getElementById("llista-opinions");

const estrelles = (n) => "★".repeat(n) + "☆".repeat(5 - n);

function pintaOpinions(to) {
  const filtrades = OPINIONS.filter((o) => to === "tots" || o.to === to);
  llistaOpinions.innerHTML = filtrades.map((o) => `
    <article class="opinio opinio--${o.to}">
      <div class="opinio__cap">
        <span class="opinio__estrelles" role="img" aria-label="${o.estrelles} de 5 estrelles">${estrelles(o.estrelles)}</span>
      </div>
      <h3>${o.titol}</h3>
      <p>${o.text}</p>
      <p class="opinio__autor"><strong>${o.autor}</strong>, ${o.detall}. ${o.data}</p>
    </article>`).join("");
}

// Resum amb la mitjana i el recompte per tipus
const mitjana = OPINIONS.reduce((s, o) => s + o.estrelles, 0) / OPINIONS.length;
const compta = (t) => OPINIONS.filter((o) => o.to === t).length;
document.getElementById("resum-opinions").textContent =
  `Valoració mitjana ${mitjana.toFixed(1).replace(".", ",")} sobre 5, amb ${OPINIONS.length} opinions: ` +
  `${compta("positiva")} positives, ${compta("neutral")} neutrals i ${compta("negativa")} crítiques constructives.`;

document.querySelectorAll(".filtre--opinions").forEach((boto) => {
  boto.addEventListener("click", () => {
    document.querySelectorAll(".filtre--opinions").forEach((b) => b.setAttribute("aria-pressed", "false"));
    boto.setAttribute("aria-pressed", "true");
    pintaOpinions(boto.dataset.to);
  });
});

pintaOpinions("tots");


/* 5. Vídeo de fons -------------------------------------------------------- */
// No es carrega si l'usuari prefereix menys moviment o té l'estalvi de dades activat.
const videoHeroi = document.querySelector(".heroi__video");
const menysMoviment = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const estalviDades = navigator.connection && navigator.connection.saveData;
if (videoHeroi && (menysMoviment || estalviDades)) {
  videoHeroi.remove();
}