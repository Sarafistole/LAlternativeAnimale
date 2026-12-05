# Design system

## Objectif et statut des choix

Le design system rassemble les règles visuelles et d'interaction partagées afin de garder une interface cohérente au fil des pages. Il décrit les orientations de la V0 sans intégrer de style dans les composants React.

- **Validé** : orientation confirmée pour le projet.
- **À confirmer** : valeur ou comportement qui ne doit pas être présenté comme définitivement choisi.

## Identité visuelle

### Orientations validées

- Univers professionnel, chaleureux, naturel, accessible et convivial.
- Typographie principale : Quicksand.
- Palette de marque articulée autour du bleu et de l'orange, sur une dominante blanche.
- Couleurs de texte suffisamment sombres pour préserver la lisibilité.
- Photographies originales de l'activité privilégiées, sous réserve de leurs droits d'utilisation.
- Interface sobre et moderne, pensée pour les usages mobiles et desktop.

Les valeurs hexadécimales, nuances, contrastes précis, tailles typographiques, espacements, rayons, ombres et breakpoints complémentaires restent **à confirmer**. Aucune valeur de marque ne doit être inventée dans le code ou présentée comme validée avant la décision correspondante.

## Tokens et Tailwind CSS 4

Un **design token** est une valeur de conception nommée et réutilisée — par exemple la couleur du texte principal. Le nom donne un sens à la valeur et évite de répéter des choix arbitraires dans chaque composant.

Tailwind CSS 4 permet de définir les tokens qui doivent produire des classes utilitaires avec la directive CSS `@theme`. Les noms de variables suivent des espaces de noms Tailwind :

| Famille de tokens | Espace de noms Tailwind CSS 4 | Exemples de noms à définir |
| --- | --- | --- |
| Couleurs | `--color-*` | `--color-brand-primary`, `--color-brand-accent`, `--color-text-primary`, `--color-surface` |
| Familles de polices | `--font-*` | `--font-sans` |
| Tailles de texte | `--text-*` | `--text-body`, `--text-heading` |
| Graisses et rythme typographique | `--font-weight-*`, `--leading-*`, `--tracking-*` | À nommer selon les besoins réels |
| Espacement | `--spacing-*` | À définir une fois l'échelle validée |
| Points de rupture | `--breakpoint-*` | À définir si les valeurs Tailwind par défaut ne répondent pas aux besoins |
| Rayons, ombres, transitions | `--radius-*`, `--shadow-*`, `--ease-*` | À définir seulement si l'interface en a besoin |

Les exemples ci-dessus sont des **noms de tokens**, pas des valeurs graphiques arrêtées. Leur valeur et leur nombre restent à confirmer.

Organisation recommandée lors de la future intégration :

1. Centraliser dans le CSS global les tokens de marque partagés qui doivent générer des classes Tailwind.
2. Employer des noms sémantiques décrivant l'usage (`text-primary`, `surface`, `focus`), plutôt que des noms liés uniquement à une teinte ou à un composant.
3. Utiliser `@theme` pour les tokens reliés aux utilitaires Tailwind; réserver les variables CSS ordinaires (`:root`) aux valeurs dynamiques ou internes qui ne doivent pas créer d'utilitaire.
4. N'ajouter une nouvelle valeur qu'après avoir vérifié qu'un token existant ne convient pas.

Schéma indicatif, **non exécutable tant que les valeurs ne sont pas choisies** :

```css
@theme {
  --color-brand-primary: /* valeur de marque validée */;
  --font-sans: /* famille Quicksand et éventuelles fontes de repli */;
}
```

Tailwind CSS transforme les variables `@theme` en utilitaires et variantes correspondants. Il faut donc conserver les noms dans les espaces de noms prévus plutôt que déclarer une variable arbitraire en s'attendant à ce qu'une classe Tailwind en découle.

## Typographie

Quicksand est la famille principale validée. Les tailles, graisses, hauteurs de ligne et usages précis (titres, texte courant, libellés) restent à établir à partir des contenus réels et de tests de lisibilité.

La stratégie de chargement de la police — fichiers hébergés avec le site ou autre source — reste à confirmer. Elle devra prendre en compte la performance, la disponibilité, les conditions d'utilisation et la confidentialité. Prévoir une famille de repli cohérente sans considérer ses paramètres comme une validation de la charte.

## Couleurs et lisibilité

Le bleu et l'orange servent de couleurs de marque; le blanc reste dominant. Des rôles sémantiques devront distinguer au minimum les surfaces, le texte, les liens, les actions, les bordures, les états et le focus. Les couleurs de texte sombres et les contrastes nécessaires priment sur une application décorative de la palette.

Les combinaisons définitives devront être contrôlées pour les textes, les composants d'interface et les états de focus au regard de l'objectif WCAG 2.2 AA. Ne pas communiquer une information uniquement par la couleur.

## Espacements et mise en page responsive

La conception est mobile-first : commencer par une mise en page utilisable sur un petit écran, puis ajouter les adaptations nécessaires aux écrans plus larges. Les espacements, largeurs de contenu, tailles de médias et règles de grille doivent former un système cohérent, mais leurs valeurs restent à confirmer.

Les variantes responsives de Tailwind CSS 4 permettent d'appliquer les styles à partir de seuils de largeur. Les valeurs par défaut de Tailwind sont disponibles; des breakpoints personnalisés ne doivent être introduits que si le contenu et la mise en page le justifient. Les dimensions finales seront validées sur des vues réelles, pas choisies uniquement d'après des appareils particuliers.

## Composants et interactions

Les composants réutilisables doivent exprimer un rôle compréhensible et partager les règles visuelles pertinentes sans devenir des abstractions génériques prématurées. Les CSS Modules sont possibles pour un besoin complexe ciblé; Tailwind reste la méthode privilégiée.

La maquette d'accueil validée comme orientation comprend :

- un en-tête avec logo, navigation et appel à l'action;
- un carrousel principal de photographies avec flèches et indicateurs de pagination sur mobile et desktop;
- des accès aux contenus consacrés aux chiens, chats et chevaux;
- une présentation d'Alexandra, de son parcours et de ses valeurs : **Passion, Respect, Bienveillance**;
- un carrousel de témoignages;
- un appel à la prise de contact;
- un pied de page avec les informations et liens utiles.

Les règles exactes des carrousels (lecture automatique ou non, arrêt, comportement au changement de page, annonces aux technologies d'assistance) restent à définir. Toute bibliothèque éventuelle, y compris Embla Carousel, est à étudier avant adoption; aucune dépendance n'est validée ici.

## Accessibilité et mouvement

L'objectif est WCAG 2.2 niveau AA. Pour chaque composant interactif :

- préférer l'élément HTML natif qui correspond à l'action;
- rendre les commandes accessibles au clavier, avec un ordre de tabulation logique et un focus visible;
- donner un nom accessible aux boutons, y compris les commandes iconographiques;
- préserver une hiérarchie de titres et des libellés compréhensibles;
- fournir des alternatives textuelles adaptées aux images informatives et éviter de répéter inutilement leur contenu;
- rendre les formulaires compréhensibles avec des libellés associés, des consignes et des erreurs annoncées clairement.

Les animations doivent rester discrètes et respecter `prefers-reduced-motion`. Avec Tailwind CSS 4, les variantes de préférence de mouvement peuvent adapter les utilitaires; le mouvement ne doit jamais être indispensable à la compréhension ou à l'utilisation de l'interface.

## Valeurs à confirmer

- Nuances exactes du bleu et de l'orange, couleurs sémantiques associées et contrastes finaux.
- Échelle typographique, graisse, interlignage et chargement de Quicksand.
- Échelle d'espacement, largeurs de contenu, rayons et éventuelles ombres.
- Breakpoints personnalisés éventuels et comportements responsive détaillés.
- États visuels des composants et comportements précis des carrousels.
- Choix d'une bibliothèque de carrousel, si une bibliothèque s'avère nécessaire.
- Sources et autorisations des photographies et autres ressources graphiques.

## Références

- [Tailwind CSS 4 — Theme variables](https://tailwindcss.com/docs/theme)
- [Tailwind CSS 4 — Hover, focus, and other states](https://tailwindcss.com/docs/hover-focus-and-other-states)
- [W3C — Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/)