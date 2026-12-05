# L'Alternative Animale

Site web vitrine de **L'Alternative Animale**, EURL fondée et dirigée par Alexandra Sanchez, dédiée à son activité d'éducation canine et d'accompagnement animalier dans le Vallespir (Pyrénées-Orientales, 66).

Ce projet est conçu et développé bénévolement par **Sarah Sanchez (Sarafistole)**, également dans le cadre de son apprentissage du développement logiciel et web (*Software & Web Development*).

## Contexte du projet

L'Alternative Animale propose un accompagnement éducatif et comportemental destiné aux propriétaires de chiens, de chats et de chevaux.

Le projet numérique a pour vocation d'accompagner le développement de l'entreprise à travers la conception progressive d'une plateforme web regroupant sa présence en ligne, ses prestations, ses ressources pédagogiques, le suivi de ses clients et la gestion de son activité professionnelle.

Le développement repose sur une architecture évolutive, permettant d'intégrer progressivement de nouvelles fonctionnalités sans nécessiter une refonte complète de l'existant.

## État du projet

| Information | Description |
| --- | --- |
| Phase actuelle | Phase 1 — Site vitrine (V0) |
| Statut | En cours de développement |
| Cadrage initial | 24 octobre 2026 |
| Initialisation du projet | Décembre 2026 |
| Mise en production prévisionnelle | Janvier–février 2027 |
| Langue de l'interface | Français |

## Roadmap

Le développement de la plateforme est organisé en quatre phases successives.

### Phase 1 — Site vitrine (V0)

Échéance prévisionnelle : janvier–février 2027.

- Présentation de l'entreprise et de sa philosophie.
- Présentation de l'éducatrice, de son parcours et de ses qualifications.
- Présentation des prestations par espèce et type d'accompagnement.
- Consultation des tarifs.
- Livre d'or et témoignages clients.
- Formulaire de contact.
- Référencement naturel et visibilité locale.
- Mentions légales et politique de confidentialité.

### Phase 2 — Application métier

Échéance prévisionnelle : décembre 2027.

- Authentification et gestion des comptes utilisateurs.
- Espace client.
- Espace administrateur.
- Suivi éducatif et comportemental personnalisé.
- Gestion des ressources pédagogiques.
- Comptes rendus et exercices individualisés.
- Messagerie structurée et transmission de fichiers.
- Planning et réservations.
- Paiements en ligne.
- Notifications.

### Phase 3 — Boutique en ligne

Échéance prévisionnelle : à partir du printemps 2028, à confirmer.

- Catalogue de produits et d'équipements.
- Recommandations personnalisées.
- Commercialisation directe et/ou affiliation.
- Intégration progressive à l'espace client.

### Phase 4 — Coaching à distance et suivi vidéo

Échéance à définir.

- Séances d'accompagnement en visioconférence.
- Observation comportementale à distance.
- Intégration de caméras compatibles.
- Gestion sécurisée des autorisations d'accès.
- Enregistrement et exploitation de contenus vidéo, sous réserve de faisabilité technique et réglementaire.

## Stack technique

### Frontend — Phase 1

| Technologie | Utilisation |
| --- | --- |
| Next.js (App Router) | Framework et routage |
| React | Construction des interfaces et composants |
| JavaScript / JSX | Langage de développement |
| Tailwind CSS 4 | Styles et design system |
| HTML5 | Structure sémantique |
| CSS3 | Styles complémentaires et animations |
| Node.js | Environnement d'exécution des outils de développement |
| npm | Gestion des dépendances |
| ESLint | Analyse statique du code |

### Backend — Prévu en phase 2

| Technologie | Utilisation |
| --- | --- |
| Python | Langage de développement backend |
| Django | Framework backend |
| Django REST Framework | API REST |
| PostgreSQL | Base de données relationnelle |

### Outils de développement et de qualité

- Visual Studio Code
- Git
- GitHub
- Prettier — formatage du code
- Playwright — tests automatisés, introduction progressive

## Architecture technique

Le projet adopte une organisation en monorepo, permettant de centraliser le frontend, le futur backend et la documentation au sein d'un même dépôt Git.

### Architecture de la V0

- Frontend développé avec Next.js et React.
- Génération statique des pages publiques et export statique, sous réserve de compatibilité avec les fonctionnalités retenues.
- Server Components privilégiés par défaut.
- Client Components réservés aux interactions nécessitant un état ou des événements navigateur.
- Architecture modulaire basée sur des composants réutilisables.
- Séparation des contenus éditoriaux, des composants de présentation et de la logique applicative.
- Centralisation des design tokens avec Tailwind CSS.
- Absence de backend métier dédié pendant la V0.

Le formulaire de contact pourra s'appuyer sur un service externe sécurisé.

### Évolution vers la phase 2

L'introduction du backend Django permettra de remplacer progressivement les sources de données statiques par des données issues d'une API REST.

Le frontend Next.js sera conservé et enrichi de nouvelles fonctionnalités, notamment les espaces client et administrateur.

## Principes de développement

Le projet repose sur les principes suivants :

- Simplicité architecturale (KISS).
- Réutilisabilité des composants.
- Séparation des responsabilités.
- Maintenabilité et lisibilité du code.
- Évolutivité progressive.
- Approche Mobile First.
- Responsive Web Design.
- HTML sémantique.
- Accessibilité numérique, avec pour objectif WCAG 2.2 niveau AA.
- Optimisation des performances web.
- Référencement naturel (SEO).
- Sécurité et protection des données personnelles.
- Documentation et traçabilité des décisions techniques.

Les choix techniques doivent répondre aux besoins actuels tout en anticipant les évolutions futures, sans introduire de complexité prématurée.

## Organisation du projet

### Structure initiale

```text
LAlternativeAnimale/
├── frontend/
├── docs/
│   ├── architecture.md
│   ├── conventions.md
│   └── design-system.md
├── .gitignore
└── README.md
```

### Responsabilités principales

| Répertoire | Responsabilité |
| --- | --- |
| frontend/ | Application web Next.js |
| docs/ | Documentation du projet |
| backend/ | Future application Django — phase 2 |

L'arborescence interne du frontend évolue progressivement en fonction des besoins du développement.

## Design et expérience utilisateur

L'identité visuelle du site repose sur une approche sobre, chaleureuse, naturelle et professionnelle, cohérente avec l'univers animalier.

Les orientations graphiques comprennent notamment :

- Typographie Quicksand.
- Utilisation prioritaire des photographies originales fournies par Alexandra.
- Palette de couleurs centralisée dans le design system.
- Composants d'interface réutilisables.
- Navigation intuitive et accessible.
- Adaptation aux différents formats d'écran.
- Animations légères respectant les préférences utilisateur.

Les règles graphiques et les composants sont documentés dans le Design System.

## Documentation

La documentation est versionnée avec le code source et enrichie progressivement au cours du développement.

### Documentation principale

- [Architecture technique](docs/architecture.md)
- [Conventions de développement](docs/conventions.md)
- [Design System](docs/design-system.md)

### Documentation complémentaire prévue

- Stratégie éditoriale et contenus.
- Stratégie de référencement naturel (SEO).
- Décisions architecturales (ADR).
- Procédures de déploiement.
- Stratégie de tests.
- Sécurité et protection des données.

## Installation et lancement en local

### Prérequis

- Git
- Node.js compatible avec la version de Next.js utilisée
- npm

### Installation des dépendances

Depuis la racine du projet :

```bash
cd frontend
npm install
```

### Démarrage du serveur de développement

```bash
npm run dev
```

Le site est accessible à l'adresse :

http://localhost:3000

### Génération du build de production

```bash
npm run build
```

### Export statique

Une fois l'export statique configuré, les fichiers de production seront générés dans le répertoire `frontend/out/`.

Ces fichiers pourront être servis par un serveur web statique.

## Gestion de versions

Le projet utilise Git pour le versionnement du code source et GitHub pour l'hébergement du dépôt.

La branche `main` représente la version de référence du projet.

Les modifications significatives sont développées sur des branches dédiées, avec des commits explicites et limités à des ensembles de modifications cohérents.

Les conventions de développement et de versionnement sont détaillées dans `docs/conventions.md`.

## Qualité et tests

La validation du site repose notamment sur :

- La vérification du responsive sur plusieurs tailles d'écran.
- Les tests de navigation et des liens.
- Les contrôles d'accessibilité.
- Les tests clavier et tactiles.
- La vérification des performances.
- La validation des formulaires.
- La vérification des métadonnées SEO.
- La réussite du build de production.
- L'introduction progressive de tests automatisés.

## Parties prenantes

| Nom | Rôle |
| --- | --- |
| Alexandra Sanchez | Porteuse du projet, validation des contenus |
| Sarah Sanchez (Sarafistole) | Gestion du projet, conception UX/UI, développement logiciel et web, documentation technique |

## Dimension pédagogique

Ce projet constitue également un support d'apprentissage appliqué à un besoin professionnel réel.

Il permet la mise en pratique et l'approfondissement des compétences suivantes :

- Analyse des besoins métier.
- Gestion et planification de projet.
- Architecture logicielle.
- Conception UX/UI.
- Développement frontend et backend.
- Conception d'API REST.
- Gestion de bases de données.
- Accessibilité et référencement web.
- Gestion de versions.
- Documentation technique.
- Tests et assurance qualité.
- Déploiement et maintenance applicative.

## Licence et propriété intellectuelle

Les modalités de licence du code source restent à formaliser.

Les droits d'utilisation des contenus éditoriaux, photographies, logos et autres ressources graphiques doivent être vérifiés avant leur publication.
