/* =====================================================
   Intranet du personnel — Musée Valmont
   Développé en interne par le service numérique (v0.9)
   ===================================================== */

// TODO avant la mise en prod : supprimer le compte de test du stagiaire !
//   identifiant : stagiaire
//   mot de passe : Valmont1897   (l'année d'ouverture, facile à retenir)

const TOKEN_KEY = "valmont_jwt";

// Jeton délivré par le « serveur » au compte stagiaire
const ISSUED_TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJsLm1hcmNoYWwiLCJyb2xlIjoic3RhZ2lhaXJlIiwibXVzZWUiOiJ2YWxtb250In0.ftAFDbk8IVI53zfMsScaaT1k17ejCBonN3twC3AWEDc";

function b64urlDecode(s) {
  s = s.replace(/-/g, "+").replace(/_/g, "/");
  while (s.length % 4) s += "=";
  return decodeURIComponent(escape(atob(s)));
}

function login(user, pass) {
  // Vérification « côté serveur » (simulation)
  if (user === "stagiaire" && pass === "Valmont1897") {
    try { localStorage.setItem(TOKEN_KEY, ISSUED_TOKEN); } catch (e) {}
    return true;
  }
  return false;
}

function verifyToken() {
  let tok;
  try { tok = localStorage.getItem(TOKEN_KEY); } catch (e) { return null; }
  if (!tok) return null;
  const parts = tok.split(".");
  if (parts.length !== 3) return null;
  let header, payload;
  try {
    header = JSON.parse(b64urlDecode(parts[0]));
    payload = JSON.parse(b64urlDecode(parts[1]));
  } catch (e) { return null; }

  const alg = String(header.alg || "").toLowerCase();

  // Jetons non signés : pratique pour les tests du prestataire.
  // TODO : refuser alg=none en production ? On verra plus tard.
  if (alg === "none") return payload;

  if (alg === "hs256") {
    // La signature HS256 n'est valide que pour le jeton réellement délivré
    return tok === ISSUED_TOKEN ? payload : null;
  }
  return null;
}

function currentToken() {
  try { return localStorage.getItem(TOKEN_KEY) || ""; } catch (e) { return ""; }
}

function logout() {
  try { localStorage.removeItem(TOKEN_KEY); } catch (e) {}
  location.href = "index.html";
}
