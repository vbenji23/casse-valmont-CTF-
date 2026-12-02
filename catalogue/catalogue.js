// Simulation (simplifiée) d'une base SQL vulnérable à l'injection.
// Rien n'est envoyé à un serveur : tout se passe dans le navigateur.

const OEUVRES = [
  { titre: "La Dame au Lys", artiste: "Anonyme flamand", annee: "v. 1620", salle: "Salle 7", statut: "expose", notes: "Retour de restauration (mardi)." },
  { titre: "Portrait d'Hortense Valmont", artiste: "C. Duran", annee: "1874", salle: "Salle 1", statut: "expose", notes: "Épouse du fondateur." },
  { titre: "Le Joueur de vielle", artiste: "École du Nord", annee: "v. 1650", salle: "Salle 2", statut: "expose", notes: "" },
  { titre: "Nature morte aux harengs", artiste: "J. Van Beke", annee: "1702", salle: "Salle 3", statut: "expose", notes: "" },
  { titre: "Vue du port de Dunkerque", artiste: "L. Morel", annee: "1781", salle: "Salle 4", statut: "expose", notes: "" },
  { titre: "La Fileuse", artiste: "A. Desmet", annee: "1866", salle: "Salle 5", statut: "expose", notes: "" },
  { titre: "Esquisse pour un plafond", artiste: "Anonyme", annee: "XVIIIe", salle: "Réserve", statut: "reserve", notes: "Mauvais état, en attente de restauration." },
  { titre: "La Dame au Lys (originale)", artiste: "Anonyme flamand", annee: "v. 1620", salle: "Réserve", statut: "reserve",
    notes: "ÉCHANGE TEMPORAIRE : copie Valmont exposée en Salle 7. Emplacement chiffré : YSJXVIW GHGZXV GJIUHV LICL · Réf. dossier : __F7__" }
];

const F7 = "fWV2cmVzM3JfbHFzX25vaXRjM2puMXtUTk9NTEFW";

function buildQuery(input) {
  return `SELECT titre, artiste, annee, salle, notes FROM oeuvres\nWHERE statut = 'expose' AND titre LIKE '%${input}%';`;
}

// Moteur SQL « jouet » : il reconnaît quelques injections classiques.
function run(input) {
  const quotes = (input.match(/'/g) || []).length;
  const hasComment = /(--|#)/.test(input);
  if (quotes % 2 === 1 && !hasComment) {
    throw new Error("ERREUR SQL 1064 : syntaxe incorrecte près de « " + input.slice(-12) + "%'; »");
  }
  const lower = input.toLowerCase();
  const tautology = /\bor\b\s*('?)(\w+)\1\s*=\s*('?)\2\3?/i.test(input) || /\bor\b\s+true\b/i.test(input);
  const reserveOr = /\bor\b\s+statut\s*=\s*'reserve/i.test(input);

  if (quotes > 0 && (tautology || reserveOr)) {
    return OEUVRES.filter(o => tautology || o.statut === "reserve" || o.statut === "expose");
  }
  if (/\bunion\b/i.test(lower)) {
    throw new Error("ERREUR SQL 1222 : les requêtes SELECT n'ont pas le même nombre de colonnes (indice : un OR suffit ici).");
  }
  const needle = input.replace(/'.*$/, "").toLowerCase();
  return OEUVRES.filter(o => o.statut === "expose" && o.titre.toLowerCase().includes(needle));
}

function render(input) {
  document.getElementById("sql").textContent = buildQuery(input);
  const res = document.getElementById("res");
  try {
    const rows = run(input);
    if (!rows.length) { res.innerHTML = `<p class="locked-msg">Aucune œuvre trouvée.</p>`; return; }
    res.innerHTML = `<table><tr><th>Titre</th><th>Artiste</th><th>Date</th><th>Salle</th><th>Notes</th></tr>` +
      rows.map(o => `<tr class="${o.statut}"><td>${V.esc(o.titre)}</td><td>${V.esc(o.artiste)}</td><td>${V.esc(o.annee)}</td><td>${V.esc(o.salle)}</td><td>${V.esc(o.notes).replace("__F7__", V.esc(V.reveal(F7)))}</td></tr>`).join("") +
      `</table>`;
  } catch (e) {
    res.innerHTML = `<p class="sqlerr">${V.esc(e.message)}</p>`;
  }
}

document.getElementById("f").addEventListener("submit", e => {
  e.preventDefault();
  const q = document.getElementById("q").value;
  history.replaceState(null, "", "?q=" + encodeURIComponent(q));
  render(q);
});

const initial = V.qs("q") || "";
document.getElementById("q").value = initial;
render(initial);
