# Duma Studio AI — site

Site vitrine one-page de **Duma Studio AI** (anciennement « DU MA App Studio »), bilingue FR/EN.

- **Production :** https://www.dumastudio.app (aussi `dumastudio.app`, `duma.wtf`) — version anglaise sur `/en`
- **Stack :** Astro 7 (pages statiques + une fonction serveur pour le formulaire, via `@astrojs/vercel`) + îles React pour les effets WebGL, hébergé sur Vercel (Node 22)

## État des lieux (décembre 2026)

**Marque** — Duma Studio AI : studio belge qui conçoit des apps sur mesure et automatise les tâches récurrentes avec l'IA. Né dans l'HORECA, ouvert à tous les secteurs. On parle en « nous », on tutoie, textes courts. Message central : le gain de temps sur les tâches répétitives comme l'encodage. Pas de mention de forfait ni de prix : chaque cas est étudié à part. Les anciens slogans (« Apps with attitude », « Made to create ») sont retirés. Pas encore de clients externes : le site ne revendique que du développement interne.

**Design** — one-pager sombre et sobre : fond `#0A0A0B`, texte `#EDEAE4`, un seul accent orange `#FF4A1C`. Polices : Geist, Instrument Serif (italiques d'accent), Geist Mono (étiquettes).

**Effets** (`src/components/Fx.tsx`) :

- Dégradé animé : [`@shadergradient/react`](https://github.com/ruucm/shadergradient) dans le hero et le bloc contact. Il dépend de three.js, **figé en 0.186** : la 0.187 casse son shader.
- Logo DU MA en métal liquide : `LiquidMetal` de [`@paper-design/shaders-react`](https://github.com/paper-design/liquid-logo), à partir de `public/duma-mark.png` (le logo sans la ligne « APP STUDIO »).
- Verre (nav, boutons) : CSS pur (`.glass`). `liquid-glass-js` n'a pas été retenu : il fige une capture de la page via html2canvas, donc ne suit pas un fond animé.
- Schéma animé du cas concret : SVG + CSS dans `Site.astro` (voir le guide plus bas).

Tout s'immobilise si `prefers-reduced-motion`.

**Structure de la page** (`src/components/Site.astro`) :

1. Nav flottante en verre (Méthode, Cas concret, Projets, FAQ, Contact, FR/EN)
2. Hero : accroche, bouton vers le formulaire, logo métal liquide sur dégradé
3. Méthode en trois étapes (Repérer, Construire, Utiliser)
4. Cas concret Événements/HORECA : schéma animé, avant/après, deux encadrés (« Le devis », « La facture »)
5. Projets en liste (vignette en couleur au survol)
6. FAQ « L'IA, sans les promesses » : 9 questions en accordéon
7. Contact : formulaire de faisabilité en trois étapes, sur dégradé
8. Footer : logo, mentions légales

**Projets présentés :**

| # | Projet | Type | URL |
|---|--------|------|-----|
| 01 | Resto1Click | Web app | https://resto1click.com |
| 02 | Ça Goutte! | App mobile | https://www.cagoutte.app |
| 03 | Convoi | Jeu mobile | https://www.convoi.games |

**Textes :** un objet `t` par langue dans `src/pages/index.astro` (FR) et `src/pages/en/index.astro` (EN).

**SEO / GEO** (`src/layouts/Layout.astro`) : URL canonique, hreflang fr/en/x-default, Open Graph / Twitter (image `og.jpg` 1200 × 630), JSON-LD (Organization, deux Service, WebSite, CollectionPage avec chaque app). Adresses avec barre finale partout (`/en/`) : `trailingSlash` dans `astro.config.mjs` et `vercel.json`. Domaines secondaires (`dumastudio.app`, `duma.wtf`) en redirection 301 vers `www.dumastudio.app`, réglée dans Vercel. Favicon et icônes générés à partir du logo sans « APP STUDIO ». Sitemap généré par `@astrojs/sitemap`, référencé dans `public/robots.txt`. Domaine de référence : `site` dans `astro.config.mjs`.

**Cas concret** — un outil interne de gestion des événements et privatisations, de la demande à la facture. Le schéma montre le tri des entrées (formulaire, e-mail, réponse client ; la newsletter est écartée), puis la fiche qui avance : demande reçue, devis PDF en FR/NL/EN, accord du client en ligne, facture d'acompte, envoi par e-mail et Peppol.

Règles de rédaction décidées pour ce cas :

- Signé « Développé pour nos propres établissements » : aucun nom de produit interne, d'établissement, de client ni de logiciel tiers.
- Aucun chiffre (temps gagné, volumes, pourcentages) : rien n'a été mesuré.
- Pas de mention d'IA dans ce cas : le tri et les devis fonctionnent par règles, pas par IA.
- Peppol : écrire « via le logiciel de facturation relié », jamais « certifié Peppol ». La seule donnée légale affichée est l'obligation de facture électronique entre entreprises belges depuis le 1er janvier 2026.

**FAQ** — angle : remettre les pendules à l'heure sur la facilité supposée de l'IA (« il suffit de brancher Claude »). Les chiffres cités ont une source affichée sous la réponse :

| Affirmation | Source |
|---|---|
| Environ 95 % des pilotes d'IA générative sans effet mesurable | Rapport MIT « The GenAI Divide » (2025), via Fortune. Base modeste (150 entretiens, 350 salariés, 300 déploiements) : chiffre indicatif. |
| Plus de 40 % des projets d'agents IA abandonnés d'ici fin 2027 | Communiqué Gartner, 25 juin 2025 (prévision). |
| Meilleurs retours dans l'automatisation des tâches administratives | Même rapport MIT. |
| Cinq causes d'échec des projets IA | Rapport RAND RRA2680-1 (2024). |
| 34,5 % des entreprises belges (10 personnes ou plus) utilisent l'IA en 2025 | Statbel, enquête TIC 2025. |

Les réponses sont aussi publiées en données structurées `FAQPage` (prop `faq` de `Layout.astro`). À revoir quand ces chiffres vieillissent. Les noms « Claude » et « ChatGPT » sont gardés dans la première question (décision du 4 décembre 2026). La FAQ ne décrit pas le fonctionnement interne de l'outil événementiel.

**Formulaire de contact** — il remplace l'adresse e-mail. Son but est d'évaluer la faisabilité, pas de vendre : l'introduction rappelle qu'un abonnement IA à 20 € ne suffit pas à automatiser un métier. Trois étapes : la tâche (description, fréquence, temps perdu par semaine), le contexte (personnes concernées, où sont les informations, logiciels, objectif recherché), les coordonnées. Pas de question sur le budget.

- Envoi : `src/pages/api/contact.ts` (seul code serveur du site) valide les champs puis envoie un e-mail à `support@dumastudio.app` par l'API Resend, avec l'adresse du visiteur en réponse.
- Variables d'environnement Vercel : `RESEND_API_KEY` (obligatoire, type secret, production). Facultatives : `CONTACT_TO`, `CONTACT_FROM` (par défaut `formulaire@dumastudio.app`, domaine à garder validé dans Resend).
- Anti-spam : champ piège `website` et contrôle de l'origine. Pas de limite de débit.
- Resend est utilisé avec le compte existant, pas via la Marketplace Vercel (qui imposait une offre payante).

**Points ouverts :**

- Teinte du dégradé à valider sur écran réel : elle tirait vers le rouge dans les captures automatiques (réglage : `color1` dans `Fx.tsx`).
- Poids : le fichier des effets fait environ 1,2 Mo avant compression (three.js). Il se charge après le texte.
- `npm audit` : 4 alertes « élevées » dans des outils de compilation amenés par `@astrojs/vercel` (`tar`, `path-to-regexp`), sans correctif disponible ; rien n'est servi aux visiteurs.
- three.js figé en 0.186 tant que shadergradient ne supporte pas la 0.187. TypeScript reste en 5.x.
- Image de partage `public/og.jpg` en français uniquement (servie aussi sur `/en/`).
- SEO de fond : pas de ville, une seule page (la FAQ a porté le texte à environ 820 mots).
- Fichiers de `public/` qui ne servent plus à la page : `panther.png`, `duma-white.png`, `duma-black.png`, `dumastudio-logo-transp.png` (ancienne image de partage, gardée pour les anciens liens), `duma-darklight_compatible.png`, `resto1click-logo.png`, `cagoutte-logo-final.png`.

**Historique**

| Date | Changement |
|------|------------|
| Déc. 2026 | FAQ sourcée, formulaire de faisabilité (Resend) à la place de l'e-mail, plus aucune mention de forfait |
| Déc. 2026 | Nouvelle marque « Duma Studio AI », one-pager sombre, effets shader, cas concret Événements, Astro 7, Tailwind retiré |
| Oct. 2026 | Refonte « Kinetic » (palette Nuit cobalt) importée depuis Claude Design |

## Guides

### Modifier un texte

Tous les textes sont dans l'objet `t` de `src/pages/index.astro` (FR) et `src/pages/en/index.astro` (EN). Modifier les deux fichiers ensemble : ils ont exactement les mêmes clés. Ton : « nous », tutoiement, phrases courtes. Le titre et la description de la page (SEO) sont en bas de ces mêmes fichiers, dans `<Layout title=… description=…>`.

### Ajouter ou retirer un projet

1. Ajouter ou retirer l'entrée dans `projects` des deux fichiers de page (`n`, `name`, `kind`, `href`, `img`, `desc`, et `imgPos` pour le cadrage).
2. Mettre l'image dans `public/` (format paysage, idéalement `.webp`).
3. Mettre à jour la liste `hasPart` du JSON-LD dans `src/layouts/Layout.astro`.
4. Mettre à jour le tableau « Projets présentés » de ce README.

### Modifier la FAQ

Tableau `faq` dans les deux fichiers de page : `q` (question), `a` (réponse en texte simple, reprise telle quelle dans les données structurées) et `src` facultatif (`label`, `href`) pour le lien de source. La première question est ouverte par défaut. Toute donnée chiffrée doit avoir sa source.

### Modifier le formulaire

- Libellés et choix : objet `form` dans les deux fichiers de page.
- Ajouter une question : l'ajouter dans `Site.astro` (attribut `name`), puis dans `src/pages/api/contact.ts` (objet `d` et tableau `rows`) pour qu'elle arrive dans l'e-mail.
- Tester en local : `npm run dev`, puis envoyer le formulaire. Sans `RESEND_API_KEY` locale, la fonction répond « not_configured » et le message d'erreur s'affiche : c'est normal.

### Changer le cas concret

- Textes : clés `caseLabel`, `caseTitle`, `before`, `after`, `highlights`, `caseNote` et `flow` dans les deux fichiers de page.
- Schéma : `flow.inputs` (4 étiquettes d'entrée), `flow.card` (titre de la fiche), `flow.fields` (4 étapes cochées l'une après l'autre), `flow.done` (pastille finale).
- Dans `Site.astro`, `noise` est l'index de l'entrée écartée par le tri (étiquette barrée, fil éteint). Le schéma attend 4 entrées et 4 étapes : les animations `f0…f3` / `c0…c3` et les positions `wireY` sont écrites pour ce nombre.

### Régler les effets

- Dégradé : props de `<ShaderGradient>` dans `src/components/Fx.tsx` (`color1/2/3`, `uSpeed`, `uStrength`, `rotationZ`, `cDistance`). Deux variantes : `hero` et `contact`. L'intensité dans le hero se règle aussi avec `.hero-bg` (opacité et masque) dans `Site.astro`.
- Logo métal liquide : props de `<LiquidMetal>` (`repetition`, `distortion`, `contour`, `speed`). L'image source est `public/duma-mark.png` : forme noire sur fond transparent, avec une marge autour.
- Verre : classe `.glass` dans `Site.astro`.

### Pièges connus

- **three.js** : ne pas monter au-delà de 0.186 sans tester, le dégradé devient noir (erreur `cube_uv_reflection_fragment` dans la console).
- **Marges des paragraphes** : `Site.astro` remet à zéro les marges avec `.duma h1, .duma h2, .duma h3, .duma p`. Une règle à une seule classe (`.ma-classe { margin: … }`) est ignorée ; écrire `.duma .ma-classe`. Même chose pour la couleur des liens (`.duma a`).
- **Vérifier le rendu** : `npm run dev` (avec l'adaptateur Vercel, `npm run preview` ne sert plus le site). Les effets WebGL ne se voient que dans un vrai navigateur.
- **Déploiement** : tout push sur `main` part en production.

## Développement

```bash
npm install
npm run dev       # serveur local
npm run build     # astro check + build (sortie dans .vercel/output)
```

## Déploiement

L'intégration Git de Vercel déploie automatiquement en production à chaque push sur `main` : un `git push` suffit (inutile de lancer aussi `vercel deploy --prod`, sinon le déploiement est fait deux fois).

## Mentions légales

- TVA BE1028.727.857
- Contact : support@dumastudio.app

© 2024–2026 Duma Studio AI. Tous droits réservés.
