# Frontend L'Alternative Animale

Application Next.js de la version vitrine (V0) de L'Alternative Animale.

## Stack

- Next.js 16 avec App Router
- React 19
- JavaScript / JSX
- Tailwind CSS 4
- Embla Carousel
- Export statique Next.js

## Développement

```bash
npm ci
npm run dev
```

Le site est accessible localement sur `http://localhost:3000`.

## Vérifications

```bash
npm run lint
npm run format:check
npm run format
npm run build
```

`npm run build` génère l'export statique dans `out/`. Ce dossier est ignoré par Git.

## Structure

- `src/app/` : routes, layout, métadonnées et styles globaux Next.js
- `src/components/layout/` : en-tête, navigation mobile et pied de page
- `src/components/sections/` : sections propres aux pages
- `src/components/ui/` : éléments d'interface réutilisables
- `src/content/` : données éditoriales structurées
- `public/` : ressources publiques

## Routes principales

- `/` : accueil
- `/a-propos` : présentation
- `/prestations` : liste des accompagnements
- `/tarifs` : grille indicative
- `/contact` : page provisoire
- `/prestations/bilan-comportemental`
- `/prestations/forfait-education`
- `/prestations/forfait-reeducation-comportementale`
- `/prestations/forfait-accompagnement-solitude`

## Contenus provisoires

Les témoignages fictifs ne sont utilisés qu'en environnement de développement. Les
tarifs prévisionnels sont également visibles uniquement en développement et restent
distincts de la présentation neutre destinée à la production.

Les informations commerciales, photographies réelles et coordonnées définitives
doivent être validées avant toute publication publique.
