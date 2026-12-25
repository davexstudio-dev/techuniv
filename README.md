# TECHUNIV

Site de la micro-entreprise TECHUNIV, projet du test TECHUNIV.
Livraison prévue le samedi 9 janvier 2027 à 10 h (Abidjan).

## Technologies

- Next.js (App Router) et TypeScript
- Tailwind CSS
- Déploiement sur Vercel

## Installation

```bash
npm install
cp .env.example .env.local
npm run dev
```

Le site tourne sur http://localhost:3000, l'administration sur `/admin`.

## Tests et sécurité

Installer Chromium une fois avec `npx playwright install chromium`, puis lancer `npm run build` et `npm run test:e2e` : Playwright démarre le build sur le port 3101 et teste les parcours existants sur ordinateur et mobile. `npm test` exécute les tests unitaires et d'intégration. En CI, le navigateur est installé avec ses dépendances système ; `npm audit --audit-level=high` vérifie les dépendances et CodeQL analyse le code JavaScript et TypeScript.

## Fonctions

| Fonction | État |
| --- | --- |
| Base du projet (accueil, `/admin` en squelette) | Réalisée |
| Blog avec commentaires | À faire |
| Mot du freelancer | À faire |
| Réalisations avec démos en autoplay à l'apparition | À faire |
| R&D | À faire |
| Formulaire de besoins client | À faire |
| Formulaire de formation (format, niveau, perspectives) avec envoi d'un mail adapté | À faire |

## Choix de conception

- Une app Next.js par projet, administration sous `/admin`.
- Aucun secret dans le dépôt : les clés vont dans `.env.local` en local et dans les variables d'environnement de Vercel.
