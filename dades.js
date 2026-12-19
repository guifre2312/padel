// Dades fictícies del prototip. En un projecte real vindrien d'una API.
const AMERICANES = [
  { dia: "Dilluns", hora: "19:00", nom: "Americana nocturna", nivell: "iniciacio", preu: 10, places: 16, inscrits: 9 },
  { dia: "Dimecres", hora: "19:00", nom: "Americana nocturna", nivell: "intermedi", preu: 11, places: 24, inscrits: 21 },
  { dia: "Dijous", hora: "20:30", nom: "Americana de nivell alt", nivell: "avancat", preu: 12, places: 16, inscrits: 6 },
  { dia: "Dissabte", hora: "10:00", nom: "Torneig social", nivell: "intermedi", preu: 15, places: 32, inscrits: 30 },
  { dia: "Diumenge", hora: "09:00", nom: "Americana familiar", nivell: "iniciacio", preu: 8, places: 20, inscrits: 12 }
];
const NIVELLS = { iniciacio: "Iniciació", intermedi: "Intermedi", avancat: "Avançat" };

// Rànquing fictici del Torneig d'Estiu (PJ = jugats, PG = guanyats, PP = perduts)
const RANQUING = {
  mixta: [
    { parella: "Laia M. / Pau R.",   pj: 6, pg: 6, pp: 0, punts: 36 },
    { parella: "Núria S. / Marc P.", pj: 6, pg: 5, pp: 1, punts: 31 },
    { parella: "Anna V. / Jordi T.", pj: 6, pg: 4, pp: 2, punts: 26 },
    { parella: "Clara B. / Oriol F.", pj: 6, pg: 3, pp: 3, punts: 20 },
    { parella: "Marta G. / Ferran C.", pj: 6, pg: 1, pp: 5, punts: 11 }
  ],
  masculina: [
    { parella: "Àlex D. / Biel N.",  pj: 6, pg: 5, pp: 1, punts: 33 },
    { parella: "Joan L. / Sergi M.", pj: 6, pg: 5, pp: 1, punts: 30 },
    { parella: "Pere A. / Roger H.", pj: 6, pg: 3, pp: 3, punts: 21 },
    { parella: "Dani K. / Eric V.",  pj: 6, pg: 2, pp: 4, punts: 15 },
    { parella: "Nil B. / Hug S.",    pj: 6, pg: 0, pp: 6, punts: 6 }
  ],
  femenina: [
    { parella: "Júlia P. / Carla R.",  pj: 6, pg: 6, pp: 0, punts: 35 },
    { parella: "Sílvia M. / Eva L.",   pj: 6, pg: 4, pp: 2, punts: 27 },
    { parella: "Irene C. / Mireia T.", pj: 6, pg: 3, pp: 3, punts: 22 },
    { parella: "Judit F. / Ona G.",    pj: 6, pg: 2, pp: 4, punts: 14 },
    { parella: "Berta H. / Aina S.",   pj: 6, pg: 1, pp: 5, punts: 9 }
  ]
};

// Opinions fictícies de socis (totes són inventades per al prototip)
const OPINIONS = [
  { autor: "Marta G.", detall: "Sòcia des del 2023", estrelles: 5, to: "positiva", data: "Novembre 2026",
    titol: "Pistes impecables i reserva sense problemes",
    text: "Les pistes sempre estan en bon estat, la il·luminació és excel·lent i la reserva en línia va molt ràpid. Un detall a millorar: als vestidors faltarien més penjadors." },
  { autor: "Jordi T.", detall: "Alumne d’intermedi", estrelles: 5, to: "positiva", data: "Octubre 2026",
    titol: "Classes ben estructurades",
    text: "L’entrenador corregeix la tècnica amb exemples concrets i en dos mesos he notat la millora. M’agradaria rebre un petit resum escrit després de cada classe per practicar pel meu compte." },
  { autor: "Laia M.", detall: "Participant d’americanes", estrelles: 4, to: "positiva", data: "Octubre 2026",
    titol: "Les americanes són el punt fort",
    text: "Molt bon ambient i bona organització. Seria ideal que els quadres es publiquessin el dia abans per poder-nos organitzar millor." },
  { autor: "Eva L.", detall: "Sòcia des del 2025", estrelles: 4, to: "positiva", data: "Setembre 2026",
    titol: "Bon equip i molt bon tracte",
    text: "L’equip de recepció és amable i resol qualsevol dubte. Afegiria una zona de descans amb més endolls per carregar el mòbil mentre esperem." },
  { autor: "Oriol F.", detall: "Jugador habitual", estrelles: 3, to: "neutral", data: "Novembre 2026",
    titol: "Bon club, però les hores punta són complicades",
    text: "Cada dia cap a les 20:00 és difícil trobar pista lliure. Una llista d’espera o avisos quan algú cancel·la ajudaria molt a aprofitar les pistes buides." },
  { autor: "Anna V.", detall: "Jugadora ocasional", estrelles: 3, to: "neutral", data: "Octubre 2026",
    titol: "Instal·lacions bones i preu correcte",
    text: "El preu és coherent amb el que s’ofereix a la zona, però per a qui juga cada setmana valoraria packs de 10 reserves amb algun descompte." },
  { autor: "Sergi M.", detall: "Soci des del 2024", estrelles: 3, to: "neutral", data: "Setembre 2026",
    titol: "Correcte, amb marge per innovar",
    text: "Tot funciona bé, però trobo a faltar més varietat d’activitats: un torneig per parelles de nivell mixt o una nit de pàdel amb música serien una bona idea." },
  { autor: "Pau R.", detall: "Soci des del 2024", estrelles: 2, to: "negativa", data: "Agost 2026",
    titol: "Massa calor a les pistes del fons",
    text: "A l’estiu les pistes 7 i 8 s’escalfen molt i la ventilació és insuficient. Uns ventiladors o obrir les finestres abans de les partides ajudaria." },
  { autor: "Núria S.", detall: "Jugadora habitual", estrelles: 2, to: "negativa", data: "Octubre 2026",
    titol: "La política de cancel·lació és poc flexible",
    text: "Em van cobrar una pista per cancel·lar amb poc marge. Entenc la norma de 24 hores, però un avís clar en el moment de reservar ho evitaria." }
];

// Configuració del sistema de reserves (simulat)
const NUM_PISTES = 8;
const PREU_VALL  = 9;   // euros per persona, franges de matí i tarda
const PREU_PUNTA = 12;  // euros per persona, a partir de les 17:00 i en cap de setmana
const JUGADORS   = 4;
const FRANGES = (() => {
  const f = [];
  for (let min = 8 * 60; min + 90 <= 24 * 60 - 60; min += 90) {
    const t = (m) => String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0");
    f.push({ inici: t(min), fi: t(min + 90), minuts: min });
  }
  return f;
})();

// Horari setmanal de classes (fictici)
const HORARI_CLASSES = [
  { dia: "Dilluns",   hora: "18:30", nivell: "iniciacio", entrenador: "Àlex R.",   places: 4, lliures: 1 },
  { dia: "Dilluns",   hora: "20:00", nivell: "avancat",   entrenador: "Mireia C.", places: 4, lliures: 2 },
  { dia: "Dimarts",   hora: "10:00", nivell: "intermedi", entrenador: "Pau V.",    places: 4, lliures: 3 },
  { dia: "Dimecres",  hora: "19:00", nivell: "iniciacio", entrenador: "Àlex R.",   places: 4, lliures: 0 },
  { dia: "Dijous",    hora: "18:30", nivell: "intermedi", entrenador: "Mireia C.", places: 4, lliures: 2 },
  { dia: "Dijous",    hora: "20:00", nivell: "avancat",   entrenador: "Pau V.",    places: 4, lliures: 1 },
  { dia: "Divendres", hora: "17:30", nivell: "iniciacio", entrenador: "Mireia C.", places: 4, lliures: 4 },
  { dia: "Dissabte",  hora: "10:30", nivell: "intermedi", entrenador: "Àlex R.",   places: 4, lliures: 2 },
  { dia: "Dissabte",  hora: "12:00", nivell: "iniciacio", entrenador: "Pau V.",    places: 4, lliures: 3 }
];

// Propers esdeveniments (fictícis). "dies" és el nombre de dies a partir d'avui, així sempre queden dates futures.
const TORNEIGS_PROPERS = [
  { dies: 3,  hora: "20:00", nom: "Americana nocturna",            tipus: "americana", nivell: "Intermedi",  preu: 11, places: 24, inscrits: 17 },
  { dies: 5,  hora: "09:30", nom: "Americana familiar",            tipus: "americana", nivell: "Iniciació",  preu: 8,  places: 20, inscrits: 20 },
  { dies: 6,  hora: "10:00", nom: "Torneig social d’hivern",       tipus: "torneig",   nivell: "Tots els nivells", preu: 15, places: 32, inscrits: 26 },
  { dies: 10, hora: "20:30", nom: "Americana de nivell alt",       tipus: "americana", nivell: "Avançat",    preu: 12, places: 16, inscrits: 8 },
  { dies: 13, hora: "09:00", nom: "Torneig de Nadal per parelles", tipus: "torneig",   nivell: "Tots els nivells", preu: 18, places: 32, inscrits: 12 }
];

// Descomptes de socis per a la calculadora de preus (fictici)
const DESCOMPTES_SOCI = {
  cap:      { nom: "No sóc soci",   matiNomes: false, percent: 0 },
  matins:   { nom: "Soci Matins",   matiNomes: true,  percent: 30 },
  complet:  { nom: "Soci Complet",  matiNomes: false, percent: 20 },
  familia:  { nom: "Soci Família",  matiNomes: false, percent: 25 }
};