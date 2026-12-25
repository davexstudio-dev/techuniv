# 0001. oRPC plutôt que tRPC pour l'API

## Contexte

L'API du site doit être définie par contrat avant son implémentation (contract-first), avec des erreurs typées, des middlewares et une limitation de débit.

## Décision

On utilise oRPC. Les contrats de base (schémas, erreurs, middlewares communs) vivent dans `base.ts`.

## Alternatives écartées

- **tRPC** : le contrat se déduit du code des procédures, donc il n'est pas défini à part.
- **Route Handlers Next.js seuls** : pas de client typé automatique.

## Conséquences

- Le contrat est écrit et relu avant l'implémentation.
- Un changement d'outil plus tard obligerait à réécrire contrats et clients.
