// Outils partagés entre toutes les pages du CTF « Le Casse du Musée Valmont »
const V = {
  KEY: "valmont_progress_v1",

  async sha256(text) {
    const data = new TextEncoder().encode(text);
    const buf = await crypto.subtle.digest("SHA-256", data);
    return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join("");
  },

  load() {
    try {
      const s = JSON.parse(localStorage.getItem(V.KEY));
      if (s && typeof s === "object") return s;
    } catch (e) { /* stockage indisponible */ }
    return { solved: {}, alert: 0, penalties: 0, hints: {}, start: null, end: null, chat: 0 };
  },

  save(state) {
    try { localStorage.setItem(V.KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
  },

  // Les flags affichés par les pages sont légèrement brouillés dans le code source
  // (base64 d'une chaîne inversée) pour ne pas se lire d'un simple Ctrl+F.
  reveal(s) { return atob(s).split("").reverse().join(""); },

  qs(name) { return new URLSearchParams(location.search).get(name); },

  esc(s) {
    return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
};
