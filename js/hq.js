// QG du casse : plan, épreuves, chrono, jauge d'alerte, canal de l'équipe
const DURATION = 45 * 60 * 1000;

const PHASES = [
  { id: 1, name: "Repérage", room: "Hall d'accueil", link: "musee/index.html", linkTxt: "Ouvrir le site public du musée",
    intro: "Le Comte : « Avant d'entrer chez quelqu'un, on apprend à connaître la maison. Fouille le site public du musée. »",
    chals: [
      { n: 1, t: "Les coulisses du site", pts: 50, d: "Les développeurs du musée laissent parfois des notes là où les visiteurs ne regardent jamais.", h: "Affiche le code source de la page d'accueil du site (Ctrl+U)." },
      { n: 2, t: "Ce que les robots ne doivent pas voir", pts: 75, d: "Le site demande poliment aux moteurs de recherche d'ignorer certaines pages. Nous, on n'est pas polis.", h: "Un fichier texte bien connu des crawlers, à la racine du dépôt : robots.txt." },
      { n: 3, t: "La devise du fondateur", pts: 75, d: "La page « Histoire » cache la devise d'Edmond Valmont, encodée. Profites-en pour bien lire sa biographie : elle resservira.", h: "Inspecte le pied de page (F12). Une chaîne qui se termine par « = », ça ne te rappelle rien ?" }
    ] },
  { id: 2, name: "Infiltration de l'intranet", room: "Bureaux du personnel", link: "intranet/index.html", linkTxt: "Ouvrir l'intranet du personnel",
    intro: "Le Comte : « L'intranet du personnel contient les plannings. Sans eux, Mila tombe nez à nez avec un gardien. »",
    chals: [
      { n: 4, t: "Compte oublié", pts: 75, d: "La page de connexion de l'intranet a été codée à la va-vite. Les développeurs ont-ils pensé à faire le ménage ?", h: "Lis le fichier intranet/app.js." },
      { n: 5, t: "Promotion express", pts: 150, d: "Te voilà stagiaire. Il te faut un accès « conservateur ». Ta session repose sur un jeton JWT…", h: "Décode le jeton (jwt.io ou CyberChef). Il est stocké dans le localStorage, clé valmont_jwt. Que se passe-t-il si l'algorithme vaut « none » ?" },
      { n: 6, t: "La fenêtre", pts: 100, d: "Le planning des rondes est en ligne. Seule la semaine en cours est affichée… officiellement. Le casse a lieu la semaine 49.", h: "Regarde l'URL de la page planning. Que contrôle vraiment le serveur ?" }
    ] },
  { id: 3, name: "Le catalogue", room: "Archives & catalogue", link: "catalogue/index.html", linkTxt: "Ouvrir le catalogue des œuvres",
    intro: "Mila : « Je suis dans la Salle 7. Il y a un truc bizarre avec le tableau, le vernis est trop frais… Regarde le catalogue. »",
    chals: [
      { n: 7, t: "Œuvres masquées", pts: 150, d: "Le moteur de recherche n'affiche que les œuvres exposées. Certaines lignes de la base portent le statut « reserve ».", h: "La requête SQL est construite en collant ta saisie dans la chaîne. Un grand classique : ' OR '1'='1" },
      { n: 8, t: "L'emplacement chiffré", pts: 125, d: "L'emplacement de l'œuvre cachée est chiffré avec un vieux chiffre polyalphabétique. La clé : le prénom qui comptait le plus pour le fondateur. Format : VALMONT{RESERVE_CASIER_XX} (XX en chiffres).", h: "Chiffre de Vigenère. La clé se trouve dans la page Histoire du site public." }
    ] },
  { id: 4, name: "La Dame au Lys", room: "Salle 7", link: "galerie/index.html", linkTxt: "Ouvrir la galerie numérique",
    intro: "Le Comte : « La reproduction numérique du tableau en dit peut-être plus que l'original. »",
    chals: [
      { n: 9, t: "Fiche technique", pts: 75, d: "Le fichier PNG de la reproduction contient plus que des pixels.", h: "Métadonnées : exiftool, strings, ou un outil en ligne comme Aperi'Solve." },
      { n: 10, t: "Sous le lys", pts: 150, d: "Le service numérique a caché un message dans les pixels eux-mêmes.", h: "Bit de poids faible (LSB) du canal rouge, pixel par pixel, ligne par ligne. zsteg, StegOnline ou un petit script Python avec Pillow." }
    ] },
  { id: 5, name: "Le PC sécurité", room: "PC sécurité", link: "logs/index.html", linkTxt: "Ouvrir les journaux du serveur",
    intro: "Brutus : « J'ai récupéré une copie des journaux du serveur web du musée. Quelqu'un d'autre rôde, j'en suis sûr. »",
    chals: [
      { n: 11, t: "Visiteur suspect", pts: 125, d: "Une autre équipe est passée par l'intranet avant nous. Son outil a laissé une signature dans les journaux.", h: "Filtre les requêtes POST. Un User-Agent qui ne ressemble à aucun navigateur…" },
      { n: 12, t: "Ils ont un nom", pts: 100, d: "Le même visiteur a lancé une recherche bien étrange dans le catalogue.", h: "Le paramètre q est en hexadécimal. CyberChef → From Hex." }
    ] },
  { id: 6, name: "La réserve", room: "Réserve", link: "messages/intercept.html", linkTxt: "Ouvrir le message intercepté",
    intro: "Brutus : « J'ai capté un message radio des rivaux. C'est chiffré, mais pas bien fort. »",
    chals: [
      { n: 13, t: "Message intercepté", pts: 150, d: "Le message est chiffré par XOR avec une clé d'un seul octet.", h: "Il n'y a que 256 clés possibles. Et les rivaux ont l'air obsédés par un certain casier (pense hexadécimal)…" },
      { n: 14, t: "Le dénouement", pts: 200, final: true, d: "Qui a remplacé la Dame au Lys par une copie avant nous ? Donne le nom de l'équipe rivale." , h: "Tu as croisé leur nom dans les journaux et dans le message intercepté." }
    ] }
];

const HASHES = {
  1: "36a8824490fc7b42a790afa29c84eac30eb15d1f3cde73dc0535a95a7b57999d",
  2: "d0a8f1115c3bd67230f61b1fd84edf4e207f4548bd4907696e004af045a4fb8d",
  3: "1ed29fe5fb391b35c8045b099ae67d4d99fe039888b4c61b825137718ed61739",
  4: "d8f4337da5fa515d178e4a3e9aaec0b5f9946980e618fa37fe46adf4cf2ce3f0",
  5: "27b90f59a6511b12dba74930879e204217deeb40acc7d58b644f3bceba0881fa",
  6: "0f8e8dd3513d92332ea9be8dbb997cbca79e686b703e15445ba992784ff30eaa",
  7: "9b53de2ad5f96d3dbe51d09d86999f22446f9227954a1455dd7c4b0967431c1e",
  8: "c5ec466c70e048c88568a4591bf244c993293c8d1c38f36178380b9dadcb8e65",
  9: "c04fc92884c88bd0e11a534fb1bf715f212d18b9a0911e6f4d37c118225c39ec",
  10: "692158fcf6d5a3ebee41e821b696c078da44f51925ae9c9619fd173e657018aa",
  11: "de2885428fa57cc2c08266e117bc4c291fd68a6b73ba7b8cadd85362badd7886",
  12: "ab8bd0d74ece1f85b6296013610cee573f1396fa3c6e057e0daa30caf40cefcf",
  13: "d9155c96633c44ffe7887bdc05bac9b04cea5346eb7619b8b83a6c084da0dad8"
};
const FINAL_ANSWER = "9c986ca819484b20b4a1dd1d0e2bf6cbdf445060ce7d38f728a4092d616b50ac";
const FINAL_FLAG = "fXQxNGZyYXBfZXNzYWNfM2x7VE5PTUxBVg==";

// Messages de l'équipe, débloqués selon le nombre de flags
const CHAT = [
  [0, "Le Comte", "Tout le monde en place. Mila sur le toit, Brutus au volant. Toi, tu es nos yeux. Commence par le site public."],
  [2, "Mila", "Je suis sur la verrière. Il fait un froid de canard. Dépêche-toi un peu 😅"],
  [3, "Le Comte", "Joli. Le fondateur était un sentimental, retiens bien ce que dit sa biographie. Passe à l'intranet."],
  [5, "Brutus", "Conservateur ? T'as monté en grade plus vite que moi en dix ans 😂"],
  [6, "Le Comte", "02 h 14. On a notre fenêtre. Maintenant, le catalogue : je veux être sûr de ce qu'on emporte."],
  [7, "Mila", "Le catalogue dit qu'il y a une 2e Dame au Lys en réserve ?! Alors celle que j'ai devant moi…"],
  [8, "Le Comte", "Casier 37. On change de cible. Jette un œil à la reproduction numérique, au cas où."],
  [10, "Brutus", "Une voiture noire tourne autour du pâté de maisons depuis 20 minutes. J'aime pas ça. Je t'envoie les journaux du serveur."],
  [12, "Le Comte", "Des rivaux. Ils sont passés avant nous. Brutus, tu captes quelque chose sur la radio ?"],
  [13, "Brutus", "Message décodé ! Ils viennent à 02 h 14, comme nous. Il faut être là avant eux."],
  [14, "Le Comte", "Mila a la vraie toile. Les rivaux arriveront devant un casier vide. Rentrez tous. Beau travail."]
];

let S = V.load();
let current = 1;

const $ = id => document.getElementById(id);
const solvedCount = () => Object.keys(S.solved).length;
const phaseSolved = p => p.chals.filter(c => S.solved[c.n]).length;
const phaseOpen = p => p.id === 1 || phaseSolved(PHASES[p.id - 2]) > 0;
const phaseDone = p => phaseSolved(p) === p.chals.length;

function toast(msg, bad) {
  const t = $("toast");
  t.textContent = msg; t.className = bad ? "show bad" : "show";
  clearTimeout(toast._t); toast._t = setTimeout(() => t.className = "", 2600);
}

function addAlert(n) {
  S.alert = Math.min(100, S.alert + n);
  if (S.alert >= 100) {
    S.penalties++; S.alert = 40;
    $("siren").classList.add("on");
    setTimeout(() => $("siren").classList.remove("on"), 2600);
    pushSys("🚨 Sirènes ! L'équipe se replie quelques minutes. Pénalité enregistrée.");
  }
  V.save(S); renderHud();
}

function renderHud() {
  $("score").textContent = `${solvedCount()} / 14`;
  $("alertTxt").textContent = `${Math.round(S.alert)} %`;
  $("alertFill").style.width = S.alert + "%";
}

function tick() {
  const c = $("chrono");
  if (!S.start) { c.textContent = "45:00"; return; }
  const now = S.end || Date.now();
  let left = DURATION - (now - S.start);
  const late = left < 0; left = Math.abs(left);
  const m = String(Math.floor(left / 60000)).padStart(2, "0");
  const s = String(Math.floor(left / 1000) % 60).padStart(2, "0");
  c.textContent = (late ? "+" : "") + `${m}:${s}`;
  c.classList.toggle("late", late);
}

function renderMap() {
  document.querySelectorAll(".room").forEach(g => {
    const p = PHASES[+g.dataset.phase - 1];
    g.classList.toggle("open", phaseOpen(p));
    g.classList.toggle("done", phaseDone(p));
    g.classList.toggle("active", p.id === current);
    g.onclick = () => { if (phaseOpen(p)) { current = p.id; renderAll(); } else toast("Salle verrouillée : termine au moins une épreuve de la salle précédente.", true); };
  });
}

function renderPhase() {
  const p = PHASES[current - 1];
  const el = $("phasePanel");
  let html = `<div class="phase-head"><h2>Phase ${p.id} · ${p.name}</h2><a class="lien" href="${p.link}" target="_blank" rel="noopener">${p.linkTxt} ↗</a></div>
    <p class="locked-msg">${p.intro}</p>`;
  for (const c of p.chals) {
    const ok = S.solved[c.n];
    html += `<div class="chal ${ok ? "ok" : ""}" id="chal${c.n}">
      <h3>${ok ? "✅" : "🔒"} ${c.t}<span class="pts">${c.pts} pts</span></h3>
      <p>${c.d}</p>`;
    if (ok) {
      html += `<div class="solved-tag">${V.esc(ok)}</div>`;
    } else {
      html += `<form class="flag-form" data-n="${c.n}">
        <input placeholder="${c.final ? "Nom de l'équipe rivale" : "VALMONT{...}"}" autocomplete="off" spellcheck="false">
        <button type="submit">${c.final ? "Répondre" : "Valider"}</button>
        <button type="button" class="ghost hintBtn" data-n="${c.n}">Indice (+5 % d'alerte)</button>
      </form>`;
      if (S.hints[c.n]) html += `<div class="hint">💡 ${c.h}</div>`;
    }
    html += `</div>`;
  }
  el.innerHTML = html;

  el.querySelectorAll(".flag-form").forEach(f => f.addEventListener("submit", onSubmit));
  el.querySelectorAll(".hintBtn").forEach(b => b.addEventListener("click", () => {
    const n = +b.dataset.n;
    if (!S.hints[n]) { S.hints[n] = true; addAlert(5); }
    renderPhase();
  }));
}

function normalize(s) {
  return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z]/g, "").replace(/^(les|le|la)/, "").replace(/x$/, "");
}

async function onSubmit(e) {
  e.preventDefault();
  const n = +e.target.dataset.n;
  const val = e.target.querySelector("input").value.trim();
  if (!val) return;
  ensureStarted();

  if (n === 14) {
    if (solvedCount() < 13) { toast("Le dénouement se joue en dernier : il te manque des flags.", true); return; }
    if (await V.sha256(normalize(val)) === FINAL_ANSWER) {
      win(14, V.reveal(FINAL_FLAG));
    } else { addAlert(12); toast("Ce n'est pas eux. L'alerte monte…", true); }
    return;
  }
  if (await V.sha256(val) === HASHES[n]) {
    win(n, val);
  } else {
    addAlert(12);
    toast("Flag incorrect. Un capteur a frémi… (+12 % d'alerte)", true);
  }
}

function win(n, flag) {
  S.solved[n] = flag;
  S.alert = Math.max(0, S.alert - 8);
  if (solvedCount() === 14 && !S.end) S.end = Date.now();
  V.save(S);
  toast("Flag validé ! 🎉");
  const p = PHASES[current - 1];
  if (phaseDone(p) && current < 6) current++;
  renderAll();
  if (solvedCount() === 14) setTimeout(showEnding, 900);
}

function pushSys(text) {
  const d = document.createElement("div");
  d.className = "msg sys"; d.textContent = text;
  $("chat").appendChild(d); $("chat").scrollTop = 1e9;
}

function renderChat() {
  const box = $("chat"); box.innerHTML = "";
  for (const [need, who, txt] of CHAT) {
    if (solvedCount() >= need) {
      const d = document.createElement("div");
      d.className = "msg" + (need === 14 ? " win" : "");
      d.innerHTML = `<b>${who}</b> · ${V.esc(txt)}`;
      box.appendChild(d);
    }
  }
  box.scrollTop = 1e9;
}

function renderProgress() {
  $("progress").innerHTML = PHASES.map(p =>
    `<li><span>${phaseDone(p) ? "✅" : phaseOpen(p) ? "🟡" : "🔒"} ${p.id}. ${p.name}</span><span>${phaseSolved(p)}/${p.chals.length}</span></li>`
  ).join("");
}

function computeRank() {
  const overtime = S.end && S.start ? Math.max(0, (S.end - S.start - DURATION) / 60000) : 0;
  const score = 1000 - S.penalties * 150 - Object.keys(S.hints).length * 20 - Math.round(overtime) * 10;
  return { score, rank: score >= 900 ? "S" : score >= 750 ? "A" : score >= 550 ? "B" : "C" };
}

function showEnding() {
  const { score, rank } = computeRank();
  const mins = S.end && S.start ? Math.round((S.end - S.start) / 60000) : "?";
  $("rank").textContent = rank;
  $("endText").innerHTML = `La vraie <em>Dame au Lys</em> a quitté la réserve à 02 h 11, trois minutes avant l'arrivée des Corbeaux.<br><br>
    Temps : <b>${mins} min</b> · Indices : <b>${Object.keys(S.hints).length}</b> · Replis : <b>${S.penalties}</b> · Score de discrétion : <b>${score}</b>`;
  $("ending").classList.add("on");
  $("ending").onclick = e => { if (e.target.id === "ending") $("ending").classList.remove("on"); };
}

function ensureStarted() {
  if (!S.start) { S.start = Date.now(); V.save(S); }
}

function renderAll() { renderHud(); renderMap(); renderPhase(); renderChat(); renderProgress(); tick(); }

// Démarrage
if (!S.start) $("intro").classList.add("on");
$("startBtn").onclick = () => { ensureStarted(); $("intro").classList.remove("on"); renderAll(); };
$("resetBtn").onclick = () => {
  if (confirm("Effacer toute ta progression et recommencer le casse ?")) {
    try { localStorage.removeItem(V.KEY); localStorage.removeItem("valmont_jwt"); } catch (e) {}
    location.reload();
  }
};
// Revenir sur la première phase non terminée
current = (PHASES.find(p => phaseOpen(p) && !phaseDone(p)) || PHASES[5]).id;
renderAll();
setInterval(tick, 1000);
