# Duma Studio AI — site

Site vitrine one-page de **Duma Studio AI** (anciennement « DU MA App Studio »), bilingue FR/EN.

- **Production :** https://www.dumastudio.app (aussi `dumastudio.app`, `duma.wtf`) — version anglaise sur `/en`
- **Stack :** Astro 7 (sortie statique) + îles React pour les effets WebGL, hébergé sur Vercel (Node 22)

## État des lieux (décembre 2026)

**Marque** — Duma Studio AI : studio belge qui conçoit des apps sur mesure et automatise les tâches récurrentes avec l'IA. Né dans l'HORECA, ouvert à tous les secteurs. On parle en « nous », on tutoie, textes courts. Les anciens slogans (« Apps with attitude », « Made to create ») sont retirés. Pas encore de clients externes : le site ne revendique que du développement interne.

**Design** — one-pager sombre et sobre : fond `#0A0A0B`, texte `#EDEAE4`, un seul accent orange `#FF4A1C`. Polices : Geist, Instrument Serif (italiques d'accent), Geist Mono (étiquettes).

**Effets** (`src/components/Fx.tsx`) :

- Dégradé animé : [`@shadergradient/react`](https://github.com/ruucm/shadergradient) dans le hero et le bloc contact. Il dépend de three.js, **figé en 0.186** : la 0.187 casse son shader.
- Logo DU MA en métal liquide : `LiquidMetal` de [`@paper-design/shaders-react`](https://github.com/paper-design/liquid-logo), à partir de `public/duma-mark.png` (le logo sans la ligne « APP STUDIO »).
- Verre (nav, boutons) : CSS pur (`.glass`). `liquid-glass-js` n'a pas été retenu : il fige une capture de la page via html2canvas, donc ne suit pas un fond animé.
- Schéma animé du cas concret (outil événementiel : demandes triées → fiche événement → devis → accord → facture) : SVG + CSS dans `Site.astro`.

Tout s'immobilise si `prefers-reduced-motion`.

**Structure de la page** (`src/components/Site.astro`) :

1. Nav flottante en verre (Méthode, Cas concret, Projets, Contact, FR/EN)
2. Hero : accroche, bouton e-mail, logo métal liquide sur dégradé
3. Méthode en trois étapes (Repérer, Construire, Utiliser)
4. Cas concret Événements/HORECA : schéma animé + avant/après
5. Projets en liste (vignette en couleur au survol)
6. Contact : adresse e-mail sur dégradé
7. Footer : logo, mentions légales

**Projets présentés :**

| # | Projet | Type | URL |
|---|--------|------|-----|
| 01 | Resto1Click | Web app | https://resto1click.com |
| 02 | Ça Goutte! | App mobile | https://www.cagoutte.app |
| 03 | Convoi | Jeu mobile | https://www.convoi.games |

**Textes :** un objet `t` par langue dans `src/pages/index.astro` (FR) et `src/pages/en/index.astro` (EN).

**SEO / GEO** (`src/layouts/Layout.astro`) : URL canonique, hreflang fr/en/x-default, Open Graph / Twitter, JSON-LD (Organization, WebSite, CollectionPage avec chaque app). Sitemap généré par `@astrojs/sitemap`, référencé dans `public/robots.txt`. Domaine de référence : `site` dans `astro.config.mjs`.

**Points ouverts :**

- Dépendances : Astro 7 depuis décembre 2026, `npm audit` à 0 faille. Tailwind retiré (seul son reset était utilisé, remplacé par quelques lignes dans `src/styles/global.css`). TypeScript reste en 5.x.
- URL canonique de la page anglaise en `/en/` alors que hreflang utilise `/en`.
- `public/panther.png` n'est plus utilisé.

## Développement

```bash
npm install
npm run dev       # serveur local
npm run build     # astro check + build dans dist/
npm run preview   # prévisualiser le build
```

## Déploiement

L'intégration Git de Vercel déploie automatiquement en production à chaque push sur `main` : un `git push` suffit (inutile de lancer aussi `vercel deploy --prod`, sinon le déploiement est fait deux fois).

## Mentions légales

- TVA BE1028.727.857
- Contact : support@dumastudio.app

© 2024–2026 Duma Studio AI. Tous droits réservés.
