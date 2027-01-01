# DESIGN.md : TECHUNIV

> Profil de marque et de design du projet. Lu par l'agent avant toute modification d'interface (skill `brand-design-system`).
> Chaque décision porte un statut : **[validé]** (dit par le propriétaire, avec la date) ou **[proposé]** (choix de l'agent, à valider).
> Questions ouvertes en fin de fichier. Le détail des niveaux et des composants vit dans `docs/design-system.md`.

## 1. Produit et public

- **Produit** : site de la micro-entreprise TECHUNIV (développement et formation) : blog, réalisations, R&D, formulaires de besoin et de formation, administration. [validé, spec #3]
- **Utilisateurs** : visiteurs pressés qui lisent sur téléphone (clients potentiels, apprenants) ; l'administrateur (le freelancer) qui modère et qualifie ; l'évaluateur du test TECHUNIV.
- **Appareils et réseau** : mobile d'abord, de 360 à 1280 px ; connexions variables en Côte d'Ivoire, pages légères. [proposé]
- **Langues et écritures** : français ; Geist couvre le latin et les accents français.

## 2. Enjeu de confiance

- **Le site ne doit jamais laisser croire** qu'une fonction simulée est réelle : le README tient le tableau réalisé / simulé / partiel. [validé, énoncé du test]
- **Risques d'imitation** : exemples de billets et de réalisations clairement marqués « à remplacer ».

## 3. Marque

- **Direction** : sobre et technique [proposé]. Palette mauve neutre (`baseColor: mauve`) avec un vert émeraude comme couleur d'action, coins arrondis (boutons en pilule, cartes et champs arrondis) à la place des angles droits de `base-lyra`, beaucoup d'air.
- **Personnalité** : fiable, précis, accessible ; à éviter : tape-à-l'œil, corporate froid, ludique.
- **Nom, logo, mascotte** : molécule `Brand` existante ; pas de logo définitif (à définir).
- **Autres directions écartées** : néo-brutaliste (fatigue visuelle sur de longs billets).

## 4. Modes de design (skill `impeccable`)

| Famille d'écrans | Mode | Remarque |
|---|---|---|
| Accueil, réalisations | Persuade | Double appel à l'action : décrire un besoin, demander une formation |
| Blog, mot du freelancer, R&D | Read | Texte courant 16-17 px, `max-w-prose`, interligne 1,6 |
| Formulaires publics | Operate | Cibles tactiles 44 px, erreurs annoncées |
| Administration | Operate | Liste responsive (cartes sur mobile, tableau dès `md`) |
| Réalisations avec démonstration | Experience | Démonstration lancée à l'apparition, `reducedMotion="user"` |

## 5. Contraintes dures (mesurées)

| Exigence | Seuil | Contrôle |
|---|---|---|
| Cible tactile | 44 px sur mobile | `scripts/measure-touch-targets.js` (skill) et revue des captures |
| Contraste du texte courant | 7:1 | `npm run check:contrast` |
| Contraste du texte | 4,5:1 | idem |
| Composants et focus (`--input`, `--ring`) | 3:1 | idem, exécuté en CI |
| Texte courant | 16 px minimum, interligne 1,6 | revue |
| Thème sombre | oui (jetons `.dark` maintenus) | page `/design-system` |
| Hors ligne | non | n/a |
| Poids de page | pas de budget chiffré ; pas de bibliothèque lourde au chargement | `next build` |

## 6. Jetons et typographie

- **Jetons** : `src/app/globals.css` (`:root` et `.dark`), exposés au thème Tailwind par `@theme inline`.
- **Palette** : `--primary` émeraude (actions), `--destructive` (erreurs), `--muted-foreground` (texte discret). `--input` (bordure de champ) et `--ring` (focus) sont des jetons d'interface : **3:1 minimum** sur le fond, opaques, jamais dilués par une opacité. `--border` reste un séparateur décoratif discret. **Statuts** : `status-*` (succès, alerte, info, danger) avec leur `-bg`, chacun avec icône et mot, portés par `StatusBadge` ; le sens ne passe jamais par la couleur seule.
- **Police** : Geist Sans et Geist Mono via `next/font`, auto-hébergées.

## 7. Composants

- **Génériques** : `src/components/atoms` (style shadcn `base-lyra`, famille Base UI). `atoms/` est la couche `ui` générée par la CLI shadcn : la composition entre primitives shadcn y est tolérée (ex. `sidebar`).
- **Métier** : molécules, organismes et gabarits dans `src/components/*` ; contenus versionnés dans `src/content/`.
- **Modifications appliquées aux composants installés** (à refaire après un `add --overwrite`) : `button` accepte `loading`, `loadingText` et `error` (avec l'atome `spinner`). Sous 768 px, boutons, champs et lignes de case font 44 px par défaut (`max-md:`), avec un texte de 16 px ; le focus est un anneau opaque de 2 px.
- **Page de démonstration** : `/design-system`, `noindex`, ouverte en local et sur les previews Vercel, absente de la production (`src/lib/design-system.ts`). Lien sur la page d'accueil hors production ; aucun lien dans `/admin`. [validé, 2027-01-01]

## 8. Registres shadcn autorisés

| Espace de noms | Statut | Raison |
|---|---|---|
| `@shadcn` (défaut) | autorisé | composants de base |
| `@efferd` | autorisé | blocs d'administration (app-shell) |
| `@react-bits` | autorisé | effets de texte (Motion) |
| `@coss` | repli | seulement ce que shadcn ne fournit pas |

Règle : relire chaque élément avant installation ; demander l'accord avant d'ajouter un registre.

## 9. Vocabulaire et voix

- **Glossaire** : `GLOSSARY.md` fait foi.
- **Personne** : vouvoiement envers les visiteurs [proposé]. **Plafond de phrase** : 20 mots.
- **Termes** : « besoin client », « demande de formation », « réalisation », « billet » (jamais « post » ni « article » seul pour un billet).

## 10. Commandes de vérification

```
npm run check:contrast
npm run lint
npm run typecheck
npm test
npm run dev   # http://localhost:3000, démonstration sur /design-system
```

## 11. Questions ouvertes

- Logo et identité définitifs de TECHUNIV.
- Tutoiement ou vouvoiement : à confirmer.
