# TECHUNIV

Site de la micro-entreprise TECHUNIV (développement et formation), projet du test TECHUNIV.
Livraison prévue le samedi 9 janvier 2027 à 10 h (Abidjan).

Le site est en cours de construction : le socle serveur, le design system et un gabarit d'administration existent ; les pages et formulaires publics ne sont pas encore développés (voir le tableau des fonctions).

## Technologies

- Next.js 16 (App Router) et TypeScript, `cacheComponents` actif
- Tailwind CSS 4 et shadcn (Base UI), atomic design
- API oRPC contract-first (voir `docs/adr/0001-orpc-contract-first.md`)
- pnpm, Biome (lint et format), zod (validation), varlock (variables d'environnement)
- Limitation de débit en mémoire, ou Upstash Redis si ses variables sont présentes
- Supabase (clients navigateur et serveur prêts, pas encore utilisés par une fonction)
- Vitest, Playwright, GitHub Actions (CI), CodeQL
- Déploiement sur Vercel

## Installation et exécution

```bash
pnpm install
# Créer .env.local avec les variables décrites dans .env.schema.
# ADMIN_PASSWORD est obligatoire (8 caractères minimum).
# ADMIN_EMAIL et ADMIN_SESSION_SECRET (32 caractères minimum pour le secret) sont nécessaires pour se connecter à /admin.
pnpm env:check   # valide les variables
pnpm dev
```

Le site tourne sur http://localhost:3000, l'administration (protégée par mot de passe) sur `/admin` et le design system sur `/design-system` (local et previews, pas en production).

| Commande | Rôle |
| --- | --- |
| `pnpm lint`, `pnpm lint:fix` | Contrôle et correction Biome |
| `pnpm typecheck` | Types (`next typegen && tsc --noEmit`) |
| `pnpm check:contrast` | Contrastes WCAG des jetons de couleur |
| `pnpm test`, `test:unit`, `test:integration` | Tests Vitest |
| `pnpm build` | Build de production |
| `pnpm test:e2e` | Parcours Playwright (après `pnpm exec playwright install chromium` et `pnpm build`) |

## Tests et sécurité

La CI exécute : qualité (lint, types, contrastes), tests unitaires, tests d'intégration, build, parcours E2E sur Chromium (ordinateur et mobile), audit des dépendances (`pnpm audit --audit-level=high`) et CodeQL, puis un verrou « CI OK ».

## Fonctions

| Fonction | État |
| --- | --- |
| Socle : Next.js, CI, tests, variables validées (varlock), clients Supabase | Réalisé |
| API oRPC : contrat de santé, limitation de débit | Réalisé |
| Design system et page `/design-system` | Réalisé |
| Gabarit d'administration (`/admin`, sections à venir) | Réalisé (maquette) |
| Contexte serveur étendu, ports de stockage et de mail en mémoire | À développer |
| Socle mobile du design system (liste responsive, cibles tactiles) | À développer |
| Connexion à l'administration | Réalisé |
| Blog public avec commentaires modérés | À développer |
| Mot du freelancer et R&D | À développer |
| Réalisations avec démonstrations à l'apparition | À développer |
| Formulaire de besoins client, qualification et suivi | À développer |
| Formulaire de formation avec mail adapté | À développer |
| Stockage Supabase et mail Resend réels | À développer |

Sans Supabase, les commentaires et demandes seront conservés en mémoire et disparaîtront à chaque redémarrage du serveur. Sans Resend, les mails seront simulés. Sans domaine d'expédition vérifié chez Resend, aucun mail réel ne peut partir vers des visiteurs quelconques. Ces limites seront reprises dans ce README à la livraison du ticket #13.

## Documentation

- [`docs/spec.md`](docs/spec.md) : spécification complète et état au 26 décembre 2026 (issue [#3](https://github.com/davexstudio-dev/techuniv/issues/3)).
- [`docs/tickets`](docs/tickets/README.md) : tickets enfants (#4 à #14).
- [`DESIGN.md`](DESIGN.md) et [`docs/design-system.md`](docs/design-system.md) : charte et composants.
- [`docs/ci-cd.md`](docs/ci-cd.md) : pipeline et règles de `main`.
- [`docs/adr`](docs/adr) : décisions d'architecture.

Les croquis cités par l'énoncé n'ont pas été transmis.

## Choix de conception

- Une seule application Next.js, administration sous `/admin`.
- Session d'administration sans état côté serveur : un cookie signé de 8 heures. La déconnexion le supprime du navigateur, mais un cookie volé reste valable jusqu'à son expiration. Changer `ADMIN_SESSION_SECRET` ferme toutes les sessions.
- Sans adresse IP transmise par l'hébergeur (hors Vercel), les visiteurs partagent un même compteur : des essais répétés peuvent bloquer la connexion 15 minutes.
- Sans Upstash, la limitation des essais est tenue en mémoire par instance : elle ne protège pas réellement la production.
- Aucun secret dans le dépôt : les clés vont dans `.env.local` en local et dans les variables d'environnement de Vercel.
