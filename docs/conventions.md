# Conventions de développement

## Portée et statut

Ces conventions s'appliquent d'abord au frontend de la V0. Elles visent à rendre le code compréhensible et cohérent; elles ne justifient pas de créer des fichiers, composants ou couches supplémentaires sans besoin concret.

- **Validé** : règle adoptée pour le projet.
- **État actuel** : règle ou outil visible dans la configuration présente.
- **À configurer** : outil souhaité qui n'est pas encore configuré.

## Langages et noms

**Validé :** le frontend V0 utilise JavaScript et JSX, sans TypeScript. Les noms suivent les conventions du langage et du framework, sauf les conventions de fichiers explicitées ci-dessous.

| Élément | Convention | Exemple |
| --- | --- | --- |
| Composant React | PascalCase | `HeroCarousel` |
| Fichier de composant React | PascalCase, extension `.jsx` | `HeroCarousel.jsx` |
| Variables et fonctions JavaScript | camelCase | `animalName`, `getServices()` |
| Props React | camelCase | `isVisible` |
| Hook personnalisé | `use` suivi d'un nom en PascalCase | `useCarousel()` |
| Constante globale stable | UPPER_SNAKE_CASE | `MAX_ITEMS` |
| Dossier métier | kebab-case | `hero-carousel/` |
| Segment d'URL public | kebab-case | `/a-propos` |
| Classe CSS personnalisée | kebab-case | `.hero-title` |
| Fonctionnalité Python prévue en phase 2 | snake_case | `get_animal_profile()` |
| Classe Python prévue en phase 2 | PascalCase | `AnimalProfile` |

`const` ne signifie pas qu'un nom doit être en UPPER_SNAKE_CASE : cette forme est réservée aux constantes globales réellement stables, pas aux variables locales ordinaires.

Next.js impose certains noms de fichiers et d'exports. Ces conventions de framework priment sur la casse habituelle des composants : conserver par exemple `page.js`, `layout.js`, `loading.js`, `error.js` et les exports spéciaux tels que `generateStaticParams`.

Utiliser `.js` pour les fichiers JavaScript requis par les conventions de route Next.js et `.jsx` pour les fichiers de composants React nommés selon le tableau. La casse du nom de fichier et celle du nom du composant exporté doivent correspondre.

## Organisation des fichiers

Placer une abstraction là où elle est utile à la lecture et à la réutilisation, sans organiser l'application en prévision de fonctionnalités hypothétiques. Un composant utilisé par une seule page peut rester près de cette page; il peut être extrait lorsque sa réutilisation ou sa complexité le justifie.

Les dossiers métier sont nommés en kebab-case. Les fichiers suivent le rôle qu'ils remplissent : nom de composant en PascalCase, nom de fonction utilitaire en camelCase, ou nom réservé par Next.js pour les fichiers de route.

L'alias `@/` est configuré dans `frontend/jsconfig.json` vers `frontend/src/`. L'utiliser pour les imports internes traversant plusieurs dossiers, par exemple `@/components/HeroCarousel`, lorsqu'il améliore la lisibilité. Les imports proches et évidents peuvent rester relatifs.

## React et Next.js

- Préférer un composant serveur par défaut. Ajouter `'use client'` seulement si l'interactivité, l'état React ou une API du navigateur le nécessite.
- Garder la frontière client aussi petite que possible; elle entraîne le code importé par cette frontière dans le graphe client.
- Donner à chaque composant une responsabilité compréhensible et des props explicites. Garder l'état local au composant qui en a besoin, sauf si plusieurs composants doivent réellement le partager.
- Employer les primitives Next.js et React adaptées aux routes, liens, métadonnées et images; vérifier leur compatibilité avec l'export statique avant d'ajouter une fonctionnalité serveur.
- Ne pas lire `window`, `document`, `localStorage` ou une autre API navigateur pendant le rendu serveur/pré-rendu.
- Ne pas masquer les erreurs par des valeurs de repli qui donnent l'impression que l'opération a réussi. Prévoir un état d'erreur compréhensible lorsqu'une opération peut échouer.

## Style JavaScript et CSS

Les fichiers actuels utilisent des guillemets doubles et des points-virgules. Garder ce style cohérent jusqu'à ce qu'un formateur configuré fixe les détails automatiquement.

**État actuel :** ESLint est configuré avec les règles Core Web Vitals de Next.js dans `frontend/eslint.config.mjs`; le script `npm run lint` lance ESLint.

**À configurer :** Prettier est retenu comme outil de formatage souhaité, mais n'est pas encore installé ni configuré. Il faudra définir sa configuration dans une étape dédiée, puis choisir comment éviter les conflits éventuels avec ESLint. Cette documentation n'ajoute pas de dépendance ni de configuration.

Tailwind CSS est la solution de style privilégiée. Les classes utilitaires doivent rester lisibles et refléter le rôle visuel de l'élément. Les CSS Modules sont réservés aux besoins ciblés où les utilitaires ne sont pas adaptés ou deviennent difficiles à maintenir; ils ne remplacent pas les tokens partagés.

## Accessibilité et qualité

- Structurer le contenu avec les éléments HTML adaptés : titres hiérarchisés, listes, liens et boutons ayant chacun leur rôle.
- S'assurer que les fonctions principales sont utilisables au clavier et que le focus est visible.
- Fournir des textes alternatifs qui décrivent l'information utile d'une image; utiliser un texte alternatif vide si l'image est purement décorative.
- Associer les champs de formulaire à des libellés, communiquer les erreurs et ne pas dépendre uniquement de la couleur.
- Respecter les préférences `prefers-reduced-motion` pour les animations et mouvements non essentiels.
- Renseigner les métadonnées SEO propres à chaque page et utiliser des titres et libellés compréhensibles hors contexte.
- Vérifier régulièrement les rendus mobile et desktop, les liens, le build et les parcours au clavier. Introduire Playwright lorsque des parcours fonctionnels justifient des tests automatisés.

L'objectif d'accessibilité du projet est WCAG 2.2 niveau AA. Une vérification automatisée peut aider à trouver certains défauts, mais ne remplace pas les essais manuels et l'évaluation des parcours réels.

## Conventions Git

Le préfixe du commit suit une catégorie conventionnelle en anglais; la description est en français et à l'infinitif :

```text
docs: documenter l'architecture du projet
feat: ajouter la navigation principale
fix: corriger le menu mobile
```

Choisir un préfixe qui décrit la nature du changement (`feat`, `fix`, `docs`, `style`, `refactor`, `chore`, etc.). Garder les commits ciblés et relire le diff avant validation. Les changements importants peuvent être développés sur une branche dédiée. Aucun commit ni push ne doit être fait sans validation explicite.

## Phase 2 : conventions Python

Pour le futur backend, les fonctions et variables utiliseront snake_case et les classes PascalCase, conformément aux conventions Python/PEP 8. Ces règles ne signifient pas que le backend doit être créé pendant la V0.