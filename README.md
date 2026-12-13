# L'Alternative Animale 🐾

**Site vitrine et projet évolutif de plateforme web pour l'éducation et l'accompagnement comportemental canin.**

L'Alternative Animale est un projet web développé pour une activité professionnelle réelle, implantée dans les Pyrénées-Orientales, principalement dans le **Vallespir et les Albères**.

Le projet est conçu et développé bénévolement par **Sarah Sanchez (Sarafistole)**. Mon travail comprend la conception UX/UI, le développement frontend, l'élaboration du design system, les réflexions d'architecture et la documentation technique.

Ce dépôt présente l'évolution d'un projet concret, de la première version vitrine jusqu'à la conception progressive de futurs services métier. Il constitue également un support d'apprentissage et de perfectionnement en développement web.

> **Statut :** Phase 1 — Site vitrine (V0) en cours de développement. Les fonctionnalités décrites dans les phases ultérieures sont des perspectives de développement, et non des fonctionnalités déjà implémentées.

---

## 1. Contexte et objectifs

L'Alternative Animale accompagne les propriétaires de chiens dans l'éducation, la compréhension du comportement de leur animal et l'amélioration de leur relation au quotidien.

L'activité se concentre exclusivement sur le **chien pour les trois prochaines années**, afin de développer une offre spécialisée et un accompagnement adapté.

Les prestations envisagées comprennent notamment :

- **Bilan comportemental** : analyse de la situation, identification des besoins et définition des objectifs d'accompagnement.
- **Forfait d'éducation canine** : apprentissages et accompagnement adaptés au chien et à son propriétaire.
- **Forfait de rééducation comportementale** : accompagnement de problématiques telles que l'agressivité, les phobies ou l'anxiété.
- **Accompagnement des difficultés liées à la solitude** : travail individualisé sur les problématiques rencontrées en l'absence du propriétaire.

Les forfaits ont vocation à s'appuyer sur plusieurs séances et un **suivi personnalisé**, afin de favoriser la progression dans la durée.

Une spécialisation plus affirmée sur les problématiques liées à la solitude pourra être mise en avant après l'obtention de la formation correspondante.

À plus long terme, l'offre pourra évoluer vers des stages thématiques, des activités autour du travail du flair ou d'autres services canins. Ces pistes restent à définir.

### Objectifs du projet web

Le projet numérique poursuit deux objectifs complémentaires :

**À court terme :**
- Présenter l'activité et son positionnement.
- Faire découvrir les prestations et les modalités d'accompagnement.
- Valoriser l'identité visuelle et les valeurs de l'entreprise.
- Faciliter la prise de contact.
- Développer progressivement la visibilité locale et le référencement naturel.

**À plus long terme :**
- Simplifier l'organisation des rendez-vous.
- Faciliter la réservation et le paiement des prestations.
- Proposer un espace client dédié au suivi individualisé.
- Centraliser les échanges, documents et ressources pédagogiques.
- Mettre à disposition des outils d'administration adaptés à l'activité.

L'ambition est de faire évoluer progressivement un site vitrine vers une **plateforme de services métier**, sans complexifier prématurément la première version.

---

## 2. État actuel du projet

| Élément | État |
|---|---|
| Phase actuelle | Phase 1 — Site vitrine V0 |
| Développement | En cours |
| Page d'accueil | Implémentée, contenus à finaliser |
| Page de contact | Route provisoire |
| Navigation complète | En cours |
| Responsive design | Implémenté sur les composants actuels |
| Témoignages authentiques | En attente de contenus autorisés |
| Backend métier | Non développé |
| Base de données clients | Non développée |
| Réservation et paiement | Non implémentés |
| Langue de l'interface | Français |

La V0 comprend actuellement les routes `/` et `/contact`.

La page de contact est provisoire : elle ne comporte pas encore de formulaire fonctionnel ni de collecte de données.

Certains contenus et médias restent volontairement à l'état de placeholders, dans l'attente de leur validation.

### Données commerciales provisoires

Le site est actuellement en développement. Les montants totaux présentés dans
l'aperçu local proviennent du prévisionnel du business plan; les volumes de
séances et les prix unitaires sont des simulations de conception. Les durées,
modalités et tarifs définitifs seront validés par Alexandra avant publication.
Le rendu de développement diffère volontairement de celui de l'export de
production, qui conserve une présentation neutre tant que ces données ne sont
pas validées.

---

## 3. Fonctionnalités déjà développées

### Interface et navigation

- Page d'accueil responsive.
- En-tête sticky.
- Navigation adaptée aux différentes tailles d'écran, dont le menu mobile reste à finaliser.
- Composants d'appel à l'action réutilisables.
- Route de contact provisoire.
- Pied de page commun aux pages existantes.

### Sections de la page d'accueil

- **Hero** : introduction à l'activité et appel à l'action.
- **Présentation** : mise en avant d'Alex et de son accompagnement.
- **Valeurs** : présentation de la démarche professionnelle.
- **Témoignages** : composant de carrousel préparé pour accueillir de futurs avis authentiques.
- **Contact** : bandeau final invitant à prendre contact.

### Carrousel de témoignages

Le carrousel repose sur **Embla Carousel** et intègre plusieurs comportements interactifs :

- Défilement automatique continu.
- Navigation tactile et par glissement.
- Prise en compte des interactions utilisateur.
- Contrôles accessibles au clavier.
- Respect de la préférence `prefers-reduced-motion`.

Les témoignages fictifs utilisés pour les démonstrations sont séparés des données publiables et exclus de la version de production.

Aucun témoignage client n'est actuellement publié sans autorisation.

### Design system et responsive design

- Palette de marque personnalisée.
- Typographie Quicksand hébergée localement.
- Design tokens centralisés dans Tailwind CSS.
- Composants réutilisables.
- Adaptation des espacements, dimensions et éléments de navigation aux différentes résolutions.
- Travail progressif sur l'accessibilité et l'ergonomie.

L'objectif d'accessibilité est **WCAG 2.2 niveau AA**. Il s'agit d'une cible de conception, et non d'une déclaration de conformité certifiée.

---

## 4. Stack technique

| Technologie | Rôle |
|---|---|
| Next.js 16 — App Router | Structure de l'application, routage et export statique |
| React 19 | Construction des interfaces en composants |
| JavaScript / JSX | Développement frontend |
| Tailwind CSS 4 | Styles, responsive design et design tokens |
| Embla Carousel 8 | Gestion du carrousel de témoignages |
| ESLint | Analyse statique du code |
| Prettier | Formatage et conventions de présentation |
| Node.js / npm | Environnement et gestion des dépendances |
| Git / GitHub | Versionnement, documentation et suivi du projet |

Les versions précises des dépendances sont définies dans `frontend/package.json` et verrouillées par `frontend/package-lock.json`.

### Pourquoi Next.js et React ?

Le choix de Next.js et React répond à plusieurs objectifs.

**Apprentissage et montée en compétences**

Ce projet me permet d'approfondir React, l'architecture en composants, les conventions d'un framework moderne et l'organisation d'une application amenée à évoluer.

**Maintenabilité**

La séparation entre composants, sections, contenus et styles facilite la réutilisation du code et les évolutions futures.

**Pertinence pour la V0**

Next.js permet de générer un site statique, adapté aux besoins actuels : une présence web principalement informative, sans nécessité de serveur applicatif dynamique.

**Évolutivité**

L'App Router et l'approche par composants permettent de structurer l'interface en prévision de fonctionnalités plus interactives.

L'évolution vers une plateforme métier ne signifie toutefois pas que Next.js prendra en charge l'intégralité du système. Un backend distinct est envisagé pour les futures règles métier, les données privées et les services applicatifs.

---

## 5. Choix d'architecture

### Une première version statique

Le frontend utilise la configuration :

```js
output: "export"
```

Le build Next.js génère des fichiers statiques dans `frontend/out/`.

Cette approche permet de démarrer avec une architecture relativement simple, un hébergement adapté à un site vitrine et une surface applicative limitée.

La génération statique ne prend pas en charge, à elle seule, les futures fonctionnalités nécessitant authentification, stockage de données ou traitements métier côté serveur.

### Une approche incrémentale

Le projet suit une démarche de développement progressif :

1. Construire une première version fonctionnelle du site vitrine.
2. Valider les contenus, l'expérience utilisateur et les besoins réels.
3. Définir les règles métier des services à venir.
4. Introduire les composants backend et les infrastructures nécessaires au fur et à mesure.

Ce choix vise à limiter la complexité initiale tout en préparant les évolutions futures.

### Séparation entre frontend et services métier

Un backend **Django REST Framework** avec **PostgreSQL** est envisagé pour les phases ultérieures.

Il pourrait prendre en charge :

- L'authentification et les autorisations.
- La gestion des comptes clients.
- Les rendez-vous et réservations.
- Les règles métier liées aux prestations.
- Le stockage et la consultation des documents.
- Les services de messagerie et de suivi.
- Les intégrations de paiement et de services externes.

**Aucun de ces modules backend n'est actuellement implémenté.** Leur architecture définitive dépendra des besoins, du budget et des contraintes de sécurité identifiés lors des prochaines phases.

---

## 6. Vision et feuille de route

Le projet est organisé en quatre grandes phases.

Cette feuille de route décrit les orientations actuelles et pourra évoluer selon les besoins de l'entreprise, les contraintes techniques et les moyens disponibles.

### Phase 1 — Site vitrine (en cours)

**Objectif : établir la présence numérique officielle de l'entreprise.**

Fonctionnalités et travaux prévus :

- Finaliser l'accueil et les contenus.
- Présenter Alex, son parcours et sa démarche.
- Créer les pages de prestations et de forfaits.
- Présenter les tarifs et les modalités de contact.
- Intégrer des témoignages authentiques autorisés.
- Finaliser la navigation et le menu mobile.
- Améliorer l'accessibilité, les performances et le SEO local.
- Préparer les mentions légales et les informations relatives à la confidentialité.
- Déployer la première version publique du site.

L'accent est mis sur une expérience claire, accessible et cohérente avec l'identité de L'Alternative Animale.

### Phase 2 — Réservation et plateforme client (envisagée)

**Objectif : accompagner l'activité quotidienne et faciliter le suivi des clients.**

Les fonctionnalités sont actuellement priorisées comme suit :

| Priorité | Module | Finalité |
|---|---|---|
| 1 | Planning et réservation | Consulter les disponibilités et organiser les rendez-vous |
| 1.5 | Acomptes et paiements | Faciliter la gestion des règlements |
| 2 | Espace client, messagerie et suivi | Centraliser les échanges et l'accompagnement personnalisé |
| 2.5 | Ressources pédagogiques et édition | Mettre des contenus à disposition et permettre leur gestion |

**Espace client envisagé**

Les propriétaires pourraient retrouver leurs rendez-vous, les comptes rendus de séances, les recommandations personnalisées et les ressources adaptées à leur accompagnement.

Une messagerie structurée pourrait faciliter les retours sur les exercices, le partage de documents et les échanges nécessaires au suivi.

**Espace d'administration envisagé**

Des outils permettraient à Alex de gérer son planning, ses clients, les comptes rendus, les ressources pédagogiques et les informations liées aux prestations.

Les notifications et les fonctionnalités de signalement restent à étudier.

Les modalités de paiement, les intégrations externes et les règles de conservation des données devront être définies avant leur réalisation.

### Phase 3 — Boutique et recommandations (envisagée)

**Objectif : proposer des ressources et équipements adaptés aux besoins des clients.**

Cette phase pourrait comprendre :

- Une boutique en ligne.
- Des recommandations de matériel et d'équipements.
- Des ressources pédagogiques complémentaires.
- Une éventuelle connexion avec l'espace client.

Le modèle économique et les fonctionnalités exactes ne sont pas encore arrêtés.

### Phase 4 — Accompagnement à distance (exploratoire)

**Objectif : étudier de nouvelles modalités de suivi à distance.**

Plusieurs pistes pourront être évaluées :

- Séances d'accompagnement en visioconférence.
- Partage de contenus vidéo.
- Observation à distance dans certains contextes d'accompagnement comportemental.
- Outils de suivi complémentaires.

L'intégration de services de visioconférence ou de dispositifs vidéo reste à étudier.

Cette phase soulève des enjeux importants en matière de consentement, de confidentialité, de sécurité des accès, de stockage et de protection de la vie privée.

Aucune solution technique n'est actuellement retenue.

---

## 7. Organisation du dépôt

```text
LAlternativeAnimale/
├── frontend/                 # Application Next.js
│   ├── public/               # Ressources publiques
│   ├── src/
│   │   ├── app/              # Routes, styles globaux et polices
│   │   ├── components/       # Composants et sections
│   │   └── content/          # Contenus structurés
│   ├── package.json
│   └── package-lock.json
├── docs/
│   ├── architecture.md       # Architecture et perspectives techniques
│   ├── conventions.md        # Conventions de développement
│   └── design-system.md      # Identité visuelle et composants
├── .gitignore
└── README.md
```

Le backend ne fait pas encore partie du dépôt.

---

## 8. Installation et développement local

### Prérequis

- Git
- Node.js compatible avec Next.js 16
- npm

### Installation

```bash
git clone https://github.com/Sarafistole/LAlternativeAnimale.git
cd LAlternativeAnimale/frontend
npm ci
```

### Lancer le serveur de développement

```bash
npm run dev
```

L'application est accessible localement sur :

[http://localhost:3000](http://localhost:3000)

### Vérifications

```bash
npm run lint
npm run format:check
npm run build
```

La commande `npm run build` génère l'export statique dans `frontend/out/`.

---

## 9. Sécurité et confidentialité

Le projet repose sur un principe fondamental :

**Le code source et les éléments de présentation peuvent être publics ; les données réelles d'exploitation de l'entreprise doivent rester privées.**

Le dépôt public peut contenir :

- Le code source et les composants.
- La documentation technique.
- Les ressources graphiques autorisées.
- Des exemples de configuration sans secrets.
- Des données fictives clairement identifiées comme telles.

En revanche, les éléments suivants ne doivent pas être publiés :

- Données personnelles des clients et informations sur leurs chiens.
- Messages et documents issus des accompagnements.
- Statistiques réelles de fréquentation et de conversion.
- Données financières et informations commerciales internes.
- Identifiants, mots de passe, clés API et autres secrets.
- Journaux contenant des informations personnelles.
- Médias privés ou documents de suivi.

### Principes prévus pour les futures fonctionnalités

Les données métier devront être hébergées dans des services sécurisés, avec des mécanismes adaptés de contrôle d'accès, d'authentification, de gestion des autorisations et de sauvegarde.

Les durées de conservation des documents et des médias devront être définies selon leur finalité, les obligations applicables et les principes du RGPD.

Les données des clients ne devront pas être accessibles depuis le dépôt public ni exposées dans le frontend.

Les variables `NEXT_PUBLIC_*`, les ressources du dossier `public/` et les fichiers JavaScript générés ne doivent jamais contenir de secrets.

### Audit du dépôt

Avant la préparation de sa publication publique, le projet a fait l'objet de vérifications avec **Gitleaks** :

- Analyse des 11 commits de `main`.
- Analyse des fichiers locaux hors caches et dépendances.
- Aucune fuite détectée dans ces périmètres.

Ces résultats ne constituent pas une garantie absolue de sécurité. Les contrôles devront être poursuivis au fil du développement.

Pour plus de détails, consulter la [documentation d'architecture](docs/architecture.md) et les [conventions de développement](docs/conventions.md).

---

## 10. Axes de progression technique

Au-delà de la réalisation du site, ce projet permet de travailler progressivement sur plusieurs compétences :

- Conception UX/UI à partir de besoins exprimés lors de réunions de cadrage.
- Développement frontend avec React et Next.js.
- Architecture orientée composants.
- Responsive design et accessibilité.
- Organisation et documentation d'un projet.
- Gestion de versions avec Git.
- Réflexion sur le déploiement, la maintenance et les coûts d'exploitation.
- Préparation d'une architecture frontend/backend.
- Protection des données et anticipation des contraintes métier.

Les fonctionnalités futures permettront également d'aborder des problématiques d'authentification, de conception d'API, de bases de données, de stockage et d'intégrations de services externes.

---

## 11. Crédits et droits

**Conception et développement**

Sarah Sanchez — **Sarafistole**

Conception UX/UI, identité visuelle, frontend, design system, architecture prévisionnelle et documentation technique.

**Projet métier**

L'Alternative Animale — Activité d'éducation et d'accompagnement comportemental canin.

**Ressources graphiques**

Le logo et les pictogrammes ont été créés spécifiquement pour le projet. Leur publication dans ce dépôt est autorisée.

Cette autorisation ne vaut pas permission générale de réutilisation de l'identité visuelle ou des éléments de marque.

**Typographie**

Quicksand est utilisée conformément à la SIL Open Font License 1.1.

La notice de licence est disponible dans [`frontend/src/app/fonts/OFL.txt`](frontend/src/app/fonts/OFL.txt).

**Licence du code**

Aucune licence open source n'est actuellement attribuée au code de ce dépôt.

Sa consultation publique n'implique pas une autorisation générale de réutilisation, de modification ou de redistribution.

---

## 12. Documentation technique

- [Architecture du projet](docs/architecture.md)
- [Conventions de développement](docs/conventions.md)
- [Design system](docs/design-system.md)

---

*Projet en cours de développement. Les fonctionnalités, choix techniques et priorités présentés dans la feuille de route sont susceptibles d'évoluer selon les besoins réels de l'activité.*