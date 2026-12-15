# Wicked Bar · Soi 6 — site vitrine

Site statique une page (5 langues : en, ko, ja, zh, th), servi par Cloudflare Workers Static Assets.

## Modifier le contenu
Tout le contenu est dans `public/js/content.js` :
- `info` : horaires (16:00 – 02:00), adresse, liens Live (YouTube) et Support The Girls, réseaux sociaux.
- `hero.image` : photo d'accueil. Photo de dos par défaut ; pour la photo visage, mettre `assets/img/hero-visage.webp` et `focus: "72% 22%"`.
- `sound.music` : mettre `assets/audio/wicked.mp3` une fois le morceau ajouté.
- `girls` : galerie des filles (`assets/girls/`).
- `events` : soirées. Une soirée disparaît toute seule après sa date (heure de Bangkok).
- `text` : tous les textes, par langue. `*mot*` = mot en vert néon.

## Mise en ligne
Cloudflare Workers Builds, branche de production `main` : chaque push sur `main` met le site à jour.
