# Design system TECHUNIV

Basé sur shadcn/ui (preset `b2p8xMPaa` : Base UI, style Lyra, mauve, primaire émeraude, Hugeicons, Geist) et organisé en design atomique.

## Niveaux

| Niveau | Dossier | Rôle | Exemples |
| --- | --- | --- | --- |
| Atomes | `src/components/atoms` | Éléments de base, sans logique métier. Installés par la CLI shadcn (alias `ui`). | Button, Badge, Input, Textarea, Label, Checkbox, Select, Separator, Avatar, Skeleton |
| Molécules | `src/components/molecules` | Assemblage de quelques atomes pour une fonction simple. | Champ de formulaire (Label + Input + erreur), carte de réalisation, ligne de commentaire, élément de navigation |
| Organismes | `src/components/organisms` | Sections autonomes qui assemblent des molécules. Les blocs `@efferd` s'y rangent. | En-tête, pied de page, section d'accueil, formulaire de besoins, formulaire de formation, liste de commentaires |
| Gabarits | `src/components/templates` | Mise en page d'une page, sans contenu réel. | Gabarit public (en-tête + contenu + pied de page), gabarit admin (barre latérale + contenu) |
| Pages | `src/app` | Gabarit rempli avec les vraies données. | `/`, `/blog`, `/realisations`, `/admin` |

## Règles

- Un atome n'importe jamais une molécule, une molécule n'importe jamais un organisme : les imports vont toujours vers le bas.
- Pas de requête de données ni de logique métier dans les atomes et les molécules.
- Couleurs et rayons via les jetons sémantiques (`bg-primary`, `text-muted-foreground`), jamais de valeurs en dur.
- Les composants shadcn sont installés avec `pnpm dlx shadcn@latest add <nom>` et atterrissent dans `atoms`. On ne modifie un atome que pour une raison de design commune à tout le site.
- Registres : `@efferd` pour les blocs (à déplacer dans `organisms` après installation, imports corrigés) et `@coss` seulement pour ce que shadcn ne fournit pas.

## Socle mobile

- `atoms/` est la couche `ui` générée par shadcn. Les nouveaux composants importent `cn` depuis `@/lib/utils`.
- **Cibles tactiles par défaut** : sous 768 px, `Button`, `Input`, `Textarea`, `SelectTrigger`, `SelectItem` et `CheckboxField` font au moins 44 px, avec un texte de 16 px (pas de zoom iOS). Rien à passer en prop, et le rendu bureau ne change pas.
- **Focus clavier** : `focus-visible:ring-2 focus-visible:ring-ring`, sans transparence (contraste d'au moins 3:1).
- **Statuts** : jetons `status-success|warning|info|danger` et leur `-bg`, contrôlés par `pnpm check:contrast`, utilisés par `StatusBadge` (icône et libellé).
- **Listes** : `ResponsiveList` (cartes sous 768 px, tableau au-dessus, actions toujours visibles). Les cellules sont rendues deux fois : ne pas y mettre d'`id`.
- **Formulaires publics** : `HoneypotField` (nom `contact_fax_confirm`).
- **Texte long** : classe `texte-lecture` (17 px, interligne 1,6, environ 65 caractères).
- **Accessibilité testée** : `axeViolations` (`tests/axe.ts`). Sous jsdom, axe ne vérifie ni le contraste ni la mise en page : ils sont contrôlés par `check:contrast` et sur les captures.

## État actuel

- **Page de démonstration** : `/design-system` (non indexée, en local et sur les previews Vercel seulement) présente chaque atome et ses variantes, avec une bascule de thème d'aperçu.
- **Bouton** : `disabled`, `loading` (avec `loadingText`) et `error` ; le message d'erreur se place à côté du bouton.
- **Molécules** : `ResponsiveList`, `StatusBadge`, `CheckboxField`, `HoneypotField`, `Showcase` (composant composé via Context), `ApiStatus` (TanStack Query + client oRPC), `BlurText` (registre `@react-bits`, Motion).
- **Organismes** : `design-system-content`, `admin-sidebar`, `admin-header`. **Gabarits** : `design-system-template`, `admin-template`.
- **Administration** : bloc `@efferd/app-shell-3` installé depuis le registre, puis rangé par niveaux (atomes `sidebar`, `sheet`, `tooltip`, `dropdown-menu`, `breadcrumb`, `collapsible`, `kbd`, `card`), traduit et nettoyé du contenu de démonstration (logo, utilisateur et liens d'Efferd retirés). La navigation vit dans `src/config/admin-nav.tsx`.
- **Pages publiques** : l'accueil et l'administration n'utilisent que les atomes et les jetons sémantiques. Le test `tests/unit/design-tokens.test.ts` échoue si une couleur en dur (palette Tailwind ou hexadécimal) apparaît dans `src/app` ou dans les molécules, organismes et gabarits.
- **Registre `@efferd`** : l'URL doit contenir `{style}` (`https://efferd.com/r/{style}/{name}.json`), sinon l'installation est refusée.
- **État** : TanStack Query pour les appels API (`src/components/providers.tsx`), Zustand pour l'état local (`src/stores`), Context pour les composants composés.
- **Mouvement** : Motion avec `reducedMotion="user"` ; skills transitions.dev installées pour les transitions CSS.
