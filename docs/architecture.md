# Architecture technique

## Objet et périmètre

Ce document décrit les choix d'architecture utiles au développement de la V0 et les contraintes à respecter pour la faire évoluer. Le contexte métier et la feuille de route complète sont décrits dans le [README principal](../README.md).

Les indications sont distinguées selon leur statut :

- **Validé** : décision retenue pour le projet.
- **État actuel** : constat sur les fichiers présents dans le dépôt.
- **À décider** : choix qui reste ouvert et ne doit pas être considéré comme acquis.

## Organisation du dépôt

**Validé :** le projet est un monorepo, c'est-à-dire un dépôt Git qui rassemble plusieurs parties du projet et sa documentation. Cette organisation facilite le suivi d'ensemble et permet de garder les décisions techniques près du code concerné.

```text
LAlternativeAnimale/
├── frontend/       # Application Next.js de la V0
├── docs/           # Documentation technique
├── backend/        # Prévu en phase 2, pas encore créé
├── .gitignore
└── README.md
```

Le frontend est l'unique application à développer en phase 1. Le backend Django et PostgreSQL est une évolution prévue, pas une dépendance de la V0.

## Stack et organisation du frontend

**Validé pour la V0 :** Next.js 16 avec App Router, React 19, JavaScript/JSX, Tailwind CSS 4, Node.js et npm. TypeScript est exclu du périmètre de la V0. ESLint et Prettier sont configurés pour l'analyse statique et le formatage.

Dans `frontend/src/app/`, les conventions Next.js définissent les routes et leurs layouts. La structure applicative peut se développer au rythme des besoins, en séparant sans surarchitecture :

- les routes et layouts propres à Next.js;
- les composants d'interface réutilisables;
- les composants de mise en page;
- les sections propres à une page;
- les interactions nécessitant du JavaScript côté navigateur;
- les contenus éditoriaux et les fonctions utilitaires.

Cette liste décrit des responsabilités, pas une obligation de créer immédiatement un dossier par catégorie. Regrouper un composant avec la page ou la fonctionnalité qui l'utilise est acceptable tant qu'il reste facile à comprendre et à faire évoluer.

L'alias `@/` est déjà défini dans `frontend/jsconfig.json` pour désigner `frontend/src/`. Il peut simplifier les imports internes lorsque les chemins relatifs deviennent difficiles à suivre.

## Rendu React et séparation des composants

**Validé :** dans l'App Router, privilégier les React Server Components (RSC). Ils sont rendus côté serveur et n'envoient pas leur code JavaScript au navigateur comme le ferait un composant client. Pour la V0, les contenus publics peuvent ainsi être rendus sans ajouter d'interactivité côté client inutile.

Un Client Component est justifié lorsqu'une interface a réellement besoin d'état React, d'événements navigateur ou d'une API du navigateur — par exemple, pour piloter un carrousel. La directive `'use client'` crée une frontière de code client : la placer au niveau le plus local possible évite de transformer inutilement toute une page en composant client.

Les composants clients sont également pré-rendus en HTML lors du build. Les API telles que `window`, `localStorage` ou `navigator` ne sont pas disponibles pendant ce rendu initial; leur utilisation doit donc être limitée au navigateur, par exemple dans un effet ou un gestionnaire d'événement.

## Export statique : stratégie et contraintes

**Validé et configuré pour la V0 :** produire un site vitrine exporté en fichiers statiques. La configuration `output: 'export'` de `frontend/next.config.mjs` demande à `next build` de générer le répertoire `frontend/out/`, qui contient les pages HTML et ressources à servir par un hébergement statique. Le build doit réussir pour que cet export soit disponible; aucun serveur Next.js n'est alors nécessaire pour répondre aux requêtes publiques.

Cache Components (`cacheComponents`) et Partial Prefetching (`partialPrefetching`) ne sont pas activés. La documentation Next.js 16 indique qu'ils ne sont pas compatibles avec `output: 'export'`; Partial Prefetching requiert en outre Cache Components. Il ne faut donc pas réintroduire ces options tant que la V0 utilise l'export statique.

Conséquences pratiques de l'export :

- Les Server Components sont exécutés pendant le build. Les données doivent donc être connues à ce moment-là; il n'existe pas de rendu dynamique par requête sur un serveur Next.js en production.
- Une route dynamique doit pouvoir être générée à l'avance. Avec l'App Router, les paramètres des routes concernées doivent être fournis au build, notamment par `generateStaticParams`. Les routes dynamiques qui attendent des chemins inconnus à l'exécution ne conviennent pas à l'export.
- Les fonctionnalités qui ont besoin d'informations propres à une requête ou d'un serveur Next.js — par exemple les cookies, les en-têtes de requête, Proxy, les Server Actions ou l'ISR — ne sont pas disponibles dans ce mode.
- Un Route Handler ne peut générer qu'une réponse statique au build (prise en charge documentée pour `GET`); il ne constitue pas un endpoint de formulaire dynamique.
- L'optimisation d'images de `next/image` avec son loader par défaut requiert un serveur d'optimisation et n'est pas prise en charge par l'export. Le choix entre fichiers statiques, image non optimisée ou loader externe devra être vérifié avant d'utiliser cette fonctionnalité.
- Le HTML d'un Client Component est lui aussi pré-rendu. Il ne faut donc pas supposer que le navigateur est disponible pendant le build.

### Formulaire de contact

La route `/contact` actuelle est une page provisoire : elle ne contient ni formulaire fonctionnel ni collecte de données. Un export statique ne peut pas traiter directement une soumission de formulaire sur le serveur du site. Si un formulaire est retenu, il devra s'appuyer soit sur un prestataire externe, soit sur un endpoint hébergé séparément et conçu pour recevoir la soumission. Le choix reste ouvert : il devra prendre en compte le RGPD, la localisation des données, la protection contre le spam, la fiabilité et le coût. Aucun secret d'accès à un service ne doit être placé dans le JavaScript livré au navigateur.

### Réversibilité

L'export statique répond aux besoins et aux contraintes d'exploitation de la V0; il n'est pas une contrainte irrévocable pour les phases suivantes. Si l'application métier exige une authentification, des réponses personnalisées ou des opérations côté serveur, il faudra réévaluer le mode de déploiement plutôt que contourner les limites de l'export.

## Contenus, SEO et médias

Pour la V0, privilégier des contenus éditoriaux disponibles au build et séparés de la présentation lorsque cela simplifie leur mise à jour. La source et le format des contenus restent à préciser selon le volume réel; une base de données ou une couche d'accès générique n'est pas nécessaire sans besoin concret.

Chaque route publique devra disposer de métadonnées adaptées à son contenu. Avec l'export, celles-ci doivent pouvoir être produites lors du build. Les URLs publiques en kebab-case et le contenu français sont définis dans [les conventions](conventions.md).

Les photographies originales de l'activité sont privilégiées, sous réserve de confirmer les droits d'utilisation, de préparer des formats adaptés et de fournir des alternatives textuelles pertinentes.

## Qualité, confidentialité et sécurité

La qualité se vérifie notamment par le lint, le formatage, le build de production, les parcours clavier, l'affichage mobile et desktop, l'accessibilité, les liens, les formulaires et les métadonnées SEO. Les scripts disponibles sont décrits dans `frontend/package.json`.

### Frontière entre les éléments publics et privés

**État actuel :** la V0 est un frontend vitrine destiné à une diffusion publique et exporté en fichiers statiques. Le backend prévu n'est pas créé, et le dépôt ne fournit actuellement ni espace privé, ni stockage de données d'activité, ni traitement serveur de soumissions. Les pages et ressources placées dans l'export ou dans `frontend/public/` sont accessibles publiquement. Le dépôt peut contenir du code et de la documentation techniques, mais ne doit pas servir de stockage aux données privées de l'entreprise.

**Éléments pouvant être publics**, après vérification de leur contenu et de leurs droits :

- le code source du frontend et les futurs composants techniques non sensibles;
- les pages vitrines, le design system et les ressources graphiques autorisées à être publiées;
- la documentation technique et des exemples de configuration fictifs, sans valeur d'accès réelle.

**Éléments privés, à ne pas versionner ni inclure dans les ressources publiques :**

- les statistiques réelles de trafic, de conversion et les tableaux de bord;
- les informations de contact transmises par les visiteurs;
- les données des clients et les informations relatives à leurs chiens;
- les informations financières, devis et factures;
- les journaux d'accès qui contiennent des données personnelles;
- les secrets, clés API, mots de passe, identifiants et accès administrateur.

### Principes pour les évolutions futures

Ces principes décrivent des exigences à appliquer si les besoins conduisent à développer des services privés. Ils ne signifient pas que ces protections existent déjà dans la V0 :

- conserver les données d'activité dans des services de stockage privés, avec des contrôles d'accès effectués côté serveur;
- authentifier les utilisateurs et appliquer des autorisations adaptées aux fonctions d'administration;
- gérer les secrets avec des variables d'environnement non versionnées ou un gestionnaire de secrets de l'hébergeur; fournir uniquement des noms et des valeurs fictives dans `.env.example`;
- concevoir les futures API avec validation des entrées, contrôles d'accès et configuration sécurisée;
- limiter la collecte aux données nécessaires, définir leur usage et leur durée de conservation avant mise en production;
- réserver les statistiques d'exploitation aux personnes explicitement autorisées;
- ne placer aucun secret dans le code client, les variables `NEXT_PUBLIC_*`, les fichiers JavaScript générés ou les fichiers publics.

Les variables `NEXT_PUBLIC_*` sont destinées aux valeurs publiables dans le navigateur : elles ne constituent jamais un emplacement pour un secret. Le fichier `.gitignore` aide à éviter l'ajout accidentel de fichiers locaux, mais ne protège ni une donnée déjà suivie par Git ni l'historique du dépôt. Toute donnée confidentielle détectée doit être traitée comme exposée, même si le dépôt est encore privé.

La collecte de données doit être minimale et justifiée. Les choix relatifs aux formulaires, aux services externes, aux cookies éventuels et aux données personnelles devront être documentés avant leur mise en production.

## Évolution prévue : phase 2

Le backend prévu en phase 2 utilisera Python, Django REST Framework et PostgreSQL et communiquera avec le frontend par API REST. Il n'est ni créé ni configuré dans le cadre de la V0.

Lorsque les besoins métier de cette phase seront connus, les sources éditoriales ou données nécessaires au frontend pourront être remplacées par des appels API ciblés. Il ne faut pas anticiper cette transition en ajoutant dès maintenant des couches d'abstraction sans cas d'usage.

## Références officielles

Les contraintes de rendu et d'export ci-dessus ont été vérifiées dans la documentation de Next.js 16, y compris les guides livrés avec la version installée :

- [Static Exports — Next.js](https://nextjs.org/docs/app/guides/static-exports)
- [Cache Components — Next.js](https://nextjs.org/docs/app/api-reference/config/next-config-js/cacheComponents)
- [Partial Prefetching — Next.js](https://nextjs.org/docs/app/api-reference/config/next-config-js/partialPrefetching)