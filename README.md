# 🏛️ Le Casse du Musée Valmont · CTF

> Samedi, 01 h 30. Le Musée Valmont expose *La Dame au Lys*, estimée à 80 millions d'euros.
> L'équipe est en place. Toi, tu restes dans la camionnette : c'est à toi d'ouvrir le chemin… numériquement.

CTF web narratif, jouable entièrement dans le navigateur. 14 flags, 6 phases, un chrono de 45 minutes et une jauge d'alerte qui monte à chaque erreur.

site est en ligne sur https://vbenji23.github.io/casse-valmont-CTF-/

## Le principe

- Un **QG interactif** : plan du musée avec gardiens en ronde, salles qui se débloquent, canal de discussion avec l'équipe (Le Comte, Mila, Brutus).
- Une **jauge d'alerte** : +12 % par mauvais flag, +5 % par indice. À 100 %, sirènes et repli de l'équipe (pénalité).
- Un **chrono** de 45 minutes et une **note de discrétion** finale (S, A, B ou C).
- Un **retournement** de scénario et une équipe rivale à démasquer.
- Un **débrief du RSSI** à la fin : pour chaque faille, le correctif qui l'aurait évitée.

## Les phases

| Phase | Salle | Thèmes |
|---|---|---|
| 1 · Repérage | Hall d'accueil | Code source, robots.txt, Base64 |
| 2 · Intranet | Bureaux du personnel | Secrets dans le JS, JWT `alg: none`, IDOR |
| 3 · Catalogue | Archives | Injection SQL, chiffre de Vigenère |
| 4 · La Dame au Lys | Salle 7 | Métadonnées PNG, stéganographie LSB |
| 5 · PC sécurité | PC sécurité | Analyse de journaux Apache, hexadécimal |
| 6 · La réserve | Réserve | XOR à un octet, dénouement |

Format des flags : `VALMONT{...}`

## Outils conseillés

DevTools du navigateur (F12), [CyberChef](https://gchq.github.io/CyberChef/), [jwt.io](https://jwt.io), exiftool, zsteg ou un script Python avec Pillow, `grep`.

## Lancer en local

```bash
git clone https://github.com/vbenji23/casse-valmont-CTF-.git
cd casse-valmont-CTF-
python3 -m http.server 8000
# puis ouvrir http://localhost:8000
```

Un serveur local est nécessaire (le visualiseur de journaux charge `access.log` avec `fetch`, et la validation des flags utilise `crypto.subtle`, disponible en HTTPS ou sur localhost).

## Technique

- HTML, CSS et JavaScript vanilla, aucune dépendance.
- Flags vérifiés par empreinte SHA-256 côté client (Web Crypto API).
- Progression sauvegardée dans le `localStorage`.
- Toutes les « failles » sont simulées dans le navigateur : aucun serveur vulnérable n'est exposé.

## ⚠️ Avertissement

Le Musée Valmont, ses employés, ses œuvres et l'équipe rivale sont entièrement fictifs. Ce projet est un exercice pédagogique : les techniques présentées ne doivent être utilisées que sur des systèmes pour lesquels on dispose d'une autorisation explicite.

---
Projet réalisé par Benjamin Vincenti, étudiant en cybersécurité à Guardia Cyber School.
