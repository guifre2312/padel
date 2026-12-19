/* ==========================================================================
   Ripoll Pàdel Club · fisioterapia.js
   Formulari de sol·licitud de cita (simulat). No depèn de dades.js.
   ========================================================================== */

const formCita = document.getElementById("form-cita");
const errorCita = document.getElementById("error-cita");
const missatgeCita = document.getElementById("missatge-cita");

function mostraErrorCita(text) {
  missatgeCita.hidden = true;
  errorCita.textContent = text;
  errorCita.hidden = false;
}

formCita.addEventListener("submit", (e) => {
  e.preventDefault();
  errorCita.hidden = true;

  const nom = document.getElementById("f-nom").value.trim();
  const correu = document.getElementById("f-correu").value.trim();
  if (nom.length < 2) return mostraErrorCita("Escriu el teu nom i cognoms.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(correu)) return mostraErrorCita("Escriu un correu electrònic vàlid.");
  if (!document.getElementById("f-privacitat").checked) return mostraErrorCita("Cal acceptar la política de privacitat.");

  const motiu = document.getElementById("f-motiu").value;
  const franja = document.getElementById("f-franja").value;

  // Només es desa el necessari (no es guarda cap detall clínic).
  try {
    const llista = JSON.parse(localStorage.getItem("ripoll_cites_fisio")) || [];
    llista.push({ nom, correu, motiu, franja, creada: new Date().toISOString() });
    localStorage.setItem("ripoll_cites_fisio", JSON.stringify(llista));
  } catch (err) { /* mode privat: el missatge es mostra igualment */ }

  missatgeCita.textContent = `Gràcies, ${nom.split(" ")[0]}! Hem rebut la teva sol·licitud (${motiu.toLowerCase()}, ${franja.toLowerCase()}). Et proposaríem una hora al correu ${correu}. (Simulació: no s’ha enviat cap correu.)`;
  missatgeCita.hidden = false;
  formCita.reset();
});