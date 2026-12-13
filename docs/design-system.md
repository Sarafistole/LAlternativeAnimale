# Design system

## Objectif et statut des choix

Le design system rassemble les règles visuelles et d'interaction partagées afin de garder une interface cohérente au fil des pages. Il décrit les orientations de la V0 sans intégrer de style dans les composants React.

- **Validé** : orientation confirmée pour le projet.
- **À confirmer** : valeur ou comportement qui ne doit pas être présenté comme définitivement choisi.

## Identité visuelle

### Orientations validées

- Univers professionnel, chaleureux, naturel, accessible et convivial.
- Typographie principale : Quicksand.
- Palette officielle : cyan `#08B1EE`, orange `#FF8200`, blanc `#FFFFFF` et anthracite `#263442`.
- Couleurs de texte suffisamment sombres pour préserver la lisibilité.
- Photographies originales de l'activité privilégiées, sous réserve de leurs droits d'utilisation.
- Interface sobre et moderne, pensée pour les usages mobiles et desktop.

Les couleurs ci-dessus sont les couleurs officielles et ne doivent pas être modifiées sans validation. Les nuances secondaires décrites plus bas sont des dérivés à usage fonctionnel, pas de nouvelles couleurs officielles.

## Tokens et Tailwind CSS 4

Un **design token** est une valeur de conception nommée et réutilisée — par exemple la couleur du texte principal. Le nom donne un sens à la valeur et évite de répéter des choix arbitraires dans chaque composant.

Tailwind CSS 4 permet de définir les tokens qui doivent produire des classes utilitaires avec la directive CSS `@theme`. Les noms de variables suivent des espaces de noms Tailwind :

| Famille de tokens | Espace de noms Tailwind CSS 4 | Exemples de noms à définir |
| --- | --- | --- |
| Couleurs | `--color-*` | `--color-brand-cyan`, `--color-text-primary`, `--color-surface-page` |
| Familles de polices | `--font-*` | `--font-sans` |
| Tailles de texte | `--text-*` | `--text-display`, `--text-heading`, `--text-subheading` |
| Graisses et rythme typographique | `--font-weight-*`, `--leading-*`, `--tracking-*` | Graisses Tailwind standard; ajouter d'autres tokens selon les besoins |
| Espacement | `--spacing-*` | `--spacing-page`, `--spacing-section`, `--spacing-stack` |
| Points de rupture | `--breakpoint-*` | À définir si les valeurs Tailwind par défaut ne répondent pas aux besoins |
| Rayons, ombres, transitions | `--radius-*`, `--shadow-*`, `--ease-*` | À définir seulement si l'interface en a besoin |

Les tokens sont centralisés dans `frontend/src/app/globals.css` :

1. Les tokens `brand-*` conservent les valeurs de marque ou nomment explicitement leurs nuances dérivées.
2. Les tokens sémantiques décrivent leur usage (`text-primary`, `surface-page`, `link-cyan`).
3. Les couleurs, tailles de texte et espacements sont exposés à Tailwind via `@theme`; les alias sémantiques utilisent `@theme inline`.
4. Les échelles fluides ci-dessous sont les valeurs initiales de la V0; elles pourront être ajustées après vérification sur les vrais contenus, sans changer les couleurs officielles.

Les alias `background` et `foreground` restent disponibles pour compatibilité. Pour le nouveau code, employer les tokens sémantiques explicites.

Tailwind CSS transforme les variables `@theme` en utilitaires et variantes correspondants. Il faut donc conserver les noms dans les espaces de noms prévus plutôt que déclarer une variable arbitraire en s'attendant à ce qu'une classe Tailwind en découle.

## Typographie

Quicksand est intégrée localement avec `next/font/local` afin d'éviter une requête de police vers un fournisseur tiers au chargement du site. Les fichiers WOFF2 statiques de la plage latine sont fournis pour les graisses 400, 500, 600 et 700; la notice et le texte de la licence SIL Open Font License 1.1 les accompagnent dans `frontend/src/app/fonts/OFL.txt`. Les fontes locales sont incluses à la compilation et servies par le site.

Usages retenus :

- Titres : graisse 600 ou 700.
- Texte courant : graisse 400 ou 500.
- Navigation et boutons : graisse 600 ou 700.
- `font-sans` utilise Quicksand; `next/font/local` génère aussi une fonte de repli système.

L'échelle initiale utilise `text-display` (`clamp(2.25rem, 1.5rem + 3vw, 3.75rem)`), `text-heading` (`clamp(1.75rem, 1.35rem + 1.5vw, 2.5rem)`) et `text-subheading` (`clamp(1.375rem, 1.2rem + 0.75vw, 1.75rem)`). Le texte courant conserve l'échelle Tailwind standard, notamment `text-base`. Les valeurs fluides évoluent avec la largeur de la fenêtre tout en restant bornées.

## Couleurs et lisibilité

Les tokens sémantiques actuels définissent les surfaces de page, les surfaces cyan et orange, les textes principaux et inversés, les textes sur cyan et orange, ainsi que les liens cyan et orange. Les couleurs de texte sur les couleurs officielles vives sont anthracite. Les couleurs officielles sont :

| Premier plan | Arrière-plan | Contraste | Usage |
| --- | --- | ---: | --- |
| Anthracite `#263442` | Blanc `#FFFFFF` | 12,71:1 | Texte principal |
| Anthracite `#263442` | Cyan `#08B1EE` | 5,16:1 | Texte sur surface cyan |
| Anthracite `#263442` | Orange `#FF8200` | 5,11:1 | Texte sur surface orange |
| Blanc `#FFFFFF` | Cyan `#08B1EE` | 2,46:1 | Insuffisant pour du texte |
| Blanc `#FFFFFF` | Orange `#FF8200` | 2,49:1 | Insuffisant pour du texte |
| Cyan `#08B1EE` | Orange `#FF8200` | 1,01:1 | Ne pas juxtaposer comme seuls repères |

Les variantes `brand-cyan-strong` (`#05739B`, 5,34:1 sur blanc) et `brand-orange-strong` (`#A65500`, 5,36:1 sur blanc) sont des dérivés plus foncés destinés notamment aux liens sur fond blanc. Elles ne remplacent pas les couleurs officielles. Les ratios sont calculés selon la formule WCAG et satisfont le seuil AA de 4,5:1 pour le texte courant dans les combinaisons indiquées. Le contraste doit être vérifié à nouveau pour chaque combinaison réelle de texte, surface, état et focus; ne jamais communiquer une information par la couleur seule.

## Espacements et mise en page responsive

La conception est mobile-first : commencer par une mise en page utilisable sur un petit écran, puis ajouter les adaptations nécessaires aux écrans plus larges. Les tokens d'espacement initiaux sont `page` (`clamp(1rem, 0.75rem + 2vw, 2rem)`), `section` (`clamp(3rem, 2rem + 4vw, 6rem)`) et `stack` (`clamp(1.5rem, 1rem + 2vw, 2.5rem)`). Ils fournissent respectivement une marge latérale, une séparation de section et un rythme vertical fluides, sans imposer de hauteur fixe.

Les variantes responsives de Tailwind CSS 4 permettent d'appliquer les styles à partir de seuils de largeur. Les valeurs par défaut de Tailwind sont disponibles; des breakpoints personnalisés ne doivent être introduits que si le contenu et la mise en page le justifient. Les dimensions finales seront validées sur des vues réelles, pas choisies uniquement d'après des appareils particuliers.

## Composants et interactions

Les composants réutilisables doivent exprimer un rôle compréhensible et partager les règles visuelles pertinentes sans devenir des abstractions génériques prématurées. Les CSS Modules sont possibles pour un besoin complexe ciblé; Tailwind reste la méthode privilégiée.

`PhotoPlaceholder` affiche les emplacements photographiques provisoires avec un fond `brand-placeholder`, une bordure anthracite pointillée et le texte « Photo à importer ». Ses dimensions et proportions s'adaptent au contexte. Son rayon et celui des CTA utilisent le token `--radius-cta-photo` défini dans `globals.css`.

La page d'accueil comprend :

- un en-tête avec logo, navigation et appel à l'action;
- un hero responsive avec un appel à l'action; aucun carrousel de photographies fonctionnel n'est actuellement intégré;
- une présentation de l'accompagnement canin;
- une présentation d'Alexandra, de son parcours et de ses valeurs : **Passion, Respect, Bienveillance**;
- un carrousel de témoignages;
- un bandeau d'appel à la prise de contact;
- un pied de page avec présentation du projet et crédits provisoires.

Le carrousel de témoignages utilise Embla Auto Scroll en boucle. Il peut être mis en pause par les interactions souris et tactiles; il respecte la préférence `prefers-reduced-motion` et conserve des commandes accessibles au clavier. Les données fictives de démonstration sont séparées des données publiables et limitées à l'environnement de développement; aucune donnée de démonstration n'est publiée en production.

## Accessibilité et mouvement

L'objectif est WCAG 2.2 niveau AA. Pour chaque composant interactif :

- préférer l'élément HTML natif qui correspond à l'action;
- rendre les commandes accessibles au clavier, avec un ordre de tabulation logique et un focus visible;
- donner un nom accessible aux boutons, y compris les commandes iconographiques;
- préserver une hiérarchie de titres et des libellés compréhensibles;
- fournir des alternatives textuelles adaptées aux images informatives et éviter de répéter inutilement leur contenu;
- rendre les formulaires compréhensibles avec des libellés associés, des consignes et des erreurs annoncées clairement.

Les animations doivent rester discrètes et respecter `prefers-reduced-motion`. Avec Tailwind CSS 4, les variantes de préférence de mouvement peuvent adapter les utilitaires; le mouvement ne doit jamais être indispensable à la compréhension ou à l'utilisation de l'interface.

## À valider pendant l'intégration

- Ajustement visuel de l'échelle typographique et des espacements à partir des contenus réels.
- Largeurs de contenu, rayons et éventuelles ombres.
- Breakpoints personnalisés éventuels et comportements responsive détaillés.
- Validation des comportements responsive, clavier, tactiles et de réduction du mouvement sur les carrousels.
- Sources et autorisations des photographies et autres ressources graphiques.

## Références

- [Tailwind CSS 4 — Theme variables](https://tailwindcss.com/docs/theme)
- [Tailwind CSS 4 — Hover, focus, and other states](https://tailwindcss.com/docs/hover-focus-and-other-states)
- [W3C — Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/)