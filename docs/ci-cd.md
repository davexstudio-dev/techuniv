# CI/CD

## Pipeline (GitHub Actions, `.github/workflows/ci.yml`)

1. **Qualité** : lint et vérification des types.
2. **Tests** : unitaires et d'intégration, en parallèle.
3. **Build** : build de production.
4. **CI OK** : verrou unique qui échoue si une étape précédente a échoué, a été annulée ou ignorée.

Le pipeline tourne sur chaque pull request vers `main` et sur chaque push sur `main`.

## Déploiement (Vercel, intégration Git)

- Chaque pull request obtient une **prévisualisation** Vercel.
- Chaque merge sur `main` déclenche la **production**.
- Rien n'atteint `main` sans passer la règle ci-dessous : la production ne part donc que de code dont le pipeline est vert.

## Règle de `main` (GitHub : Settings → Rules → Rulesets)

Importer `docs/ruleset-main.json`. Elle exige :

- une pull request pour tout changement (aucun push direct) ;
- le check **CI OK** vert et la branche à jour avant le merge ;
- aucune suppression ni réécriture d'historique de `main`.

Le contournement est limité au rôle Admin (le propriétaire du dépôt).

## Mise en route de Vercel (une fois)

1. Importer le dépôt dans Vercel (New Project).
2. Framework : Next.js (détecté), aucune commande à changer.
3. Ajouter les variables d'environnement de `.env.example` dans Project Settings → Environment Variables. Jamais de secret dans le dépôt.
4. Dans Settings → Git, laisser les déploiements de prévisualisation actifs.
