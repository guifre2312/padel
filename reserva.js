/* ==========================================================================
   Ripoll Pàdel Club · reserva.js
   Sistema de reserves simulat. Les reserves es desen al localStorage.
   Depèn de dades.js (NUM_PISTES, FRANGES, PREU_VALL, PREU_PUNTA, JUGADORS)
   Índex: 0 Dependències · 1 Emmagatzematge · 2 Utilitats · 3 Dies · 4 Calendari · 5 Resum
          6 Confirmació · 7 Les meves reserves · 8 Inici
   ========================================================================== */

/* 0. Comprovació de dependències ------------------------------------------ */
// Si js/dades.js és una versió antiga, es mostra un avís en lloc de deixar la pàgina buida.
if (typeof FRANGES === "undefined" || typeof NUM_PISTES === "undefined") {
  const av = document.getElementById("avis-dia");
  av.textContent = "Falta actualitzar el fitxer js/dades.js (no conté les dades de les pistes). Substitueix-lo per la versió nova i recarrega la pàgina.";
  av.hidden = false;
  throw new Error("reserva.js: falta FRANGES / NUM_PISTES a dades.js");
}

/* 1. Emmagatzematge ------------------------------------------------------- */
const CLAU = "ripoll_reserves";

function llegeixReserves() {
  try { return JSON.parse(localStorage.getItem(CLAU)) || []; }
  catch (e) { return []; }
}
function desaReserves(llista) {
  try { localStorage.setItem(CLAU, JSON.stringify(llista)); }
  catch (e) { /* mode privat: la reserva només dura mentre la pàgina és oberta */ }
}

/* 2. Utilitats ------------------------------------------------------------ */
const dosDigits = (n) => String(n).padStart(2, "0");
const aISO = (d) => `${d.getFullYear()}-${dosDigits(d.getMonth() + 1)}-${dosDigits(d.getDate())}`;
const deISO = (iso) => { const [a, m, d] = iso.split("-").map(Number); return new Date(a, m - 1, d); };
const dataLlarga = (iso) => deISO(iso).toLocaleDateString("ca-ES", { weekday: "long", day: "numeric", month: "long" });

function esCapDeSetmana(iso) { const s = deISO(iso).getDay(); return s === 0 || s === 6; }
function preuPerPersona(iso, idxFranja) {
  return esCapDeSetmana(iso) || FRANGES[idxFranja].minuts >= 17 * 60 ? PREU_PUNTA : PREU_VALL;
}

// Ocupació simulada però estable: el mateix dia/hora/pista dóna sempre el mateix resultat.
function ocupadaSimulada(iso, idxFranja, pista) {
  const llavor = Number(iso.replace(/-/g, "")) + idxFranja * 7919 + pista * 104729;
  const valor = (Math.imul(llavor, 2654435761) >>> 0) % 100;
  const llindar = FRANGES[idxFranja].minuts >= 17 * 60 ? 62 : 35;   // més demanda a la tarda
  return valor < llindar;
}

function franjaPassada(iso, idxFranja) {
  const ara = new Date();
  if (iso !== aISO(ara)) return false;
  return FRANGES[idxFranja].minuts <= ara.getHours() * 60 + ara.getMinutes();
}

function franjaLliure(iso, idxFranja, pista) {
  const meva = llegeixReserves().some((r) => r.data === iso && r.franja === idxFranja && r.pista === pista);
  return !meva && !franjaPassada(iso, idxFranja) && !ocupadaSimulada(iso, idxFranja, pista);
}
function lliuresDelDia(iso) {
  let n = 0;
  FRANGES.forEach((f, i) => { for (let p = 1; p <= NUM_PISTES; p++) if (franjaLliure(iso, i, p)) n++; });
  return n;
}
const diaN = (n) => new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate() + n);

/* Estat de la pàgina */
const avui = new Date();
// Si avui ja no queda cap franja (per exemple, de nit), s'obre el primer dia amb pistes lliures.
let diaTriat = aISO(avui);
for (let n = 0; n < 14; n++) {
  if (lliuresDelDia(aISO(diaN(n))) > 0) { diaTriat = aISO(diaN(n)); break; }
}
let triada = null;                       // { franja, pista }

const elDies   = document.getElementById("dies");
const elCap    = document.getElementById("cap-calendari");
const elCos    = document.getElementById("cos-calendari");
const elDetall = document.getElementById("detall-reserva");
const elForm   = document.getElementById("form-reserva");
const elBoto   = document.getElementById("boto-confirma");
const elError  = document.getElementById("error-form");
const elMsg    = document.getElementById("missatge");
const elMeves  = document.getElementById("llista-meves");

/* 3. Dies ----------------------------------------------------------------- */
function pintaDies() {
  elDies.innerHTML = "";
  for (let i = 0; i < 14; i++) {
    const d = new Date(avui.getFullYear(), avui.getMonth(), avui.getDate() + i);
    const iso = aISO(d);
    const b = document.createElement("button");
    b.type = "button";
    b.className = "dia";
    b.dataset.dia = iso;
    b.setAttribute("aria-pressed", String(iso === diaTriat));
    b.setAttribute("aria-label", dataLlarga(iso));
    const complet = lliuresDelDia(iso) === 0;
    if (complet) b.classList.add("dia--complet");
    b.innerHTML = `<small>${d.toLocaleDateString("ca-ES", { weekday: "short" })}</small>
                   <strong>${d.getDate()}</strong>
                   <small>${complet ? "Complet" : d.toLocaleDateString("ca-ES", { month: "short" })}</small>`;
    elDies.appendChild(b);
  }
}

elDies.addEventListener("click", (e) => {
  const b = e.target.closest("button[data-dia]");
  if (!b) return;
  diaTriat = b.dataset.dia;
  triada = null;
  pintaDies(); pintaCalendari(); pintaResum();
});

/* 4. Calendari ------------------------------------------------------------ */
function pintaCalendari() {
  const meves = llegeixReserves();

  let cap = "<tr><th scope=\"col\">Hora</th>";
  for (let p = 1; p <= NUM_PISTES; p++) cap += `<th scope="col">Pista ${p}</th>`;
  elCap.innerHTML = cap + "</tr>";

  let cos = "";
  FRANGES.forEach((f, i) => {
    cos += `<tr><th scope="row">${f.inici} a ${f.fi}</th>`;
    for (let p = 1; p <= NUM_PISTES; p++) {
      const meva = meves.some((r) => r.data === diaTriat && r.franja === i && r.pista === p);
      const seleccionada = triada && triada.franja === i && triada.pista === p;
      const bloquejada = franjaPassada(diaTriat, i) || ocupadaSimulada(diaTriat, i, p);
      const etiqueta = `Pista ${p}, ${f.inici}`;
      let boto;
      if (meva)            boto = `<button type="button" class="franja franja--meva" disabled aria-label="${etiqueta}, la teva reserva">La teva</button>`;
      else if (bloquejada) {
        const passada = franjaPassada(diaTriat, i);
        boto = `<button type="button" class="franja" disabled aria-label="${etiqueta}, ${passada ? "ja ha passat" : "ocupada"}">${passada ? "Passada" : "Ocupada"}</button>`;
      }
      else                 boto = `<button type="button" class="franja" data-f="${i}" data-p="${p}" aria-pressed="${!!seleccionada}" aria-label="${etiqueta}, lliure">${seleccionada ? "Triada" : "Lliure"}</button>`;
      cos += `<td>${boto}</td>`;
    }
    cos += "</tr>";
  });
  elCos.innerHTML = cos;

  const avis = document.getElementById("avis-dia");
  const n = lliuresDelDia(diaTriat);
  avis.hidden = n > 0;
  avis.textContent = "Aquest dia ja no queden pistes lliures. Tria un altre dia de la llista de dalt.";
}

elCos.addEventListener("click", (e) => {
  const b = e.target.closest("button[data-f]");
  if (!b) return;
  triada = { franja: Number(b.dataset.f), pista: Number(b.dataset.p) };
  pintaCalendari(); pintaResum();
});

/* 5. Resum ---------------------------------------------------------------- */
function pintaResum() {
  if (!triada) {
    elDetall.innerHTML = '<p class="resum__buit">Tria una hora i una pista al calendari.</p>';
    elBoto.disabled = true;
    return;
  }
  const f = FRANGES[triada.franja];
  const pp = preuPerPersona(diaTriat, triada.franja);
  elDetall.innerHTML = `
    <dl class="resum__llista">
      <div><dt>Dia</dt><dd>${dataLlarga(diaTriat)}</dd></div>
      <div><dt>Hora</dt><dd>${f.inici} a ${f.fi}</dd></div>
      <div><dt>Pista</dt><dd>${triada.pista}</dd></div>
      <div><dt>Per persona</dt><dd>${pp} €</dd></div>
      <div class="resum__total"><dt>Total de la pista</dt><dd>${pp * JUGADORS} €</dd></div>
    </dl>`;
  elBoto.disabled = false;
}

/* 6. Confirmació ---------------------------------------------------------- */
function mostraError(text) { elError.textContent = text; elError.hidden = false; }

elForm.addEventListener("submit", (e) => {
  e.preventDefault();
  elError.hidden = true;
  if (!triada) return mostraError("Tria primer una hora i una pista.");

  const nom = document.getElementById("nom").value.trim();
  const correu = document.getElementById("correu").value.trim();
  if (nom.length < 2) return mostraError("Escriu el teu nom i cognoms.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(correu)) return mostraError("Escriu un correu electrònic vàlid.");
  if (!document.getElementById("privacitat").checked) return mostraError("Cal acceptar la política de privacitat.");

  const llista = llegeixReserves();
  const ocupada = llista.some((r) => r.data === diaTriat && r.franja === triada.franja && r.pista === triada.pista);
  if (ocupada) return mostraError("Aquesta pista ja està reservada. Tria’n una altra.");

  const reserva = {
    id: Date.now().toString(36),
    data: diaTriat, franja: triada.franja, pista: triada.pista,
    nom, correu, preu: preuPerPersona(diaTriat, triada.franja) * JUGADORS
  };
  llista.push(reserva);
  desaReserves(llista);

  const f = FRANGES[reserva.franja];
  elMsg.textContent = `Reserva confirmada: pista ${reserva.pista}, ${dataLlarga(reserva.data)} de ${f.inici} a ${f.fi}. ` +
                      `(Simulació: no s’ha enviat cap correu a ${correu}.)`;
  elMsg.hidden = false;

  triada = null;
  elForm.reset();
  pintaCalendari(); pintaResum(); pintaMeves();
  document.getElementById("meves").scrollIntoView({ behavior: "smooth", block: "start" });
});

/* 7. Les meves reserves --------------------------------------------------- */
function pintaMeves() {
  const llista = llegeixReserves()
    .sort((a, b) => a.data.localeCompare(b.data) || a.franja - b.franja);

  if (llista.length === 0) {
    elMeves.innerHTML = '<li class="buit">Encara no tens cap reserva.</li>';
    return;
  }
  elMeves.innerHTML = llista.map((r) => {
    const f = FRANGES[r.franja];
    return `<li class="meva">
      <div>
        <strong>${dataLlarga(r.data)}, ${f.inici} a ${f.fi}</strong>
        <span>Pista ${r.pista}, ${r.preu} € en total, a nom de ${r.nom.replace(/</g, "&lt;")}</span>
      </div>
      <button type="button" class="cancela" data-id="${r.id}">Cancel·la</button>
    </li>`;
  }).join("");
}

elMeves.addEventListener("click", (e) => {
  const b = e.target.closest("button[data-id]");
  if (!b || !window.confirm("Vols cancel·lar aquesta reserva?")) return;
  desaReserves(llegeixReserves().filter((r) => r.id !== b.dataset.id));
  elMsg.hidden = true;
  pintaCalendari(); pintaMeves();
});

/* 8. Inici ---------------------------------------------------------------- */
pintaDies();
pintaCalendari();
pintaResum();
pintaMeves();