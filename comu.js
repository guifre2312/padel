/* ==========================================================================
   Ripoll Pàdel Club · comu.js
   Codi compartit per totes les pàgines: menú lateral i any del peu.
   ========================================================================== */

/* Menú lateral --------------------------------------------------------- */
const menuBoto = document.querySelector(".menu-boto");
const menu     = document.getElementById("menu");
const vel      = document.getElementById("vel");

function canviaMenu(obert) {
  menu.classList.toggle("obert", obert);
  menu.setAttribute("aria-hidden", String(!obert));
  vel.hidden = !obert;
  menuBoto.setAttribute("aria-expanded", String(obert));
  (obert ? menu.querySelector(".lateral__tanca") : menuBoto).focus();
}

menuBoto.addEventListener("click", () => canviaMenu(true));
menu.querySelector(".lateral__tanca").addEventListener("click", () => canviaMenu(false));
vel.addEventListener("click", () => canviaMenu(false));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu.classList.contains("obert")) canviaMenu(false);
});


/* Peu ------------------------------------------------------------------ */
document.getElementById("any").textContent = new Date().getFullYear();