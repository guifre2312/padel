/* ==========================================================================
   Ripoll Pàdel Club · preus.js
   Calculadora de preu de pista.
   Depèn de dades.js (PREU_VALL, PREU_PUNTA, JUGADORS, DESCOMPTES_SOCI)
   ========================================================================== */

if (typeof PREU_VALL === "undefined" || typeof DESCOMPTES_SOCI === "undefined") {
  document.getElementById("r-nota").textContent =
    "Falta actualitzar el fitxer js/dades.js. Substitueix-lo per la versió nova i recarrega la pàgina.";
  throw new Error("preus.js: falta DESCOMPTES_SOCI a dades.js");
}

const campDia = document.getElementById("c-dia");
const campHora = document.getElementById("c-hora");
const campJugadors = document.getElementById("c-jugadors");
const campSoci = document.getElementById("c-soci");

// 36,00 -> "36 €"; 38,4 -> "38,40 €"
function euros(n) {
  const text = Number.isInteger(n) ? String(n) : n.toFixed(2).replace(".", ",");
  return text + " €";
}

function calcula() {
  const punta = campDia.value === "cap" || campHora.value === "tarda";
  const totalBase = (punta ? PREU_PUNTA : PREU_VALL) * JUGADORS;      // preu de la pista sencera
  const soci = DESCOMPTES_SOCI[campSoci.value];
  const aplica = soci.percent > 0 && (!soci.matiNomes || !punta);
  const total = aplica ? Math.round(totalBase * (100 - soci.percent)) / 100 : totalBase;
  const jugadors = Number(campJugadors.value);

  document.getElementById("r-total").textContent = euros(total);
  document.getElementById("r-pp").textContent = euros(Math.round((total / jugadors) * 100) / 100);

  let nota = "";
  if (aplica) nota = `Amb ${soci.nom} estalvies ${euros(Math.round((totalBase - total) * 100) / 100)} en aquesta pista.`;
  else if (soci.percent > 0) nota = `${soci.nom} només té descompte en pistes de matí els dies laborables.`;
  else if (jugadors < JUGADORS) nota = "El preu de la pista és el mateix; es reparteix entre els jugadors que sigueu.";
  document.getElementById("r-nota").textContent = nota;
}

[campDia, campHora, campJugadors, campSoci].forEach((c) => c.addEventListener("change", calcula));
document.getElementById("form-calculadora").addEventListener("submit", (e) => e.preventDefault());
calcula();