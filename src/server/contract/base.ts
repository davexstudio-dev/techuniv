import { oc } from "@orpc/contract"
import { z } from "zod"

/**
 * Contrat de base : les erreurs communes à toutes les opérations.
 * Chaque contrat de fonctionnalité part de `base` et ajoute ses propres schémas.
 * Les échecs de schéma zod renvoient nativement BAD_REQUEST (400) avec les champs fautifs.
 */
export const baseErrors = {
  NOT_FOUND: {
    status: 404,
    message: "Ressource introuvable.",
  },
  RATE_LIMITED: {
    status: 429,
    message: "Trop de requêtes, réessayez plus tard.",
    data: z.object({ retryAfterSeconds: z.number().int().nonnegative() }),
  },
  UNAUTHORIZED: {
    status: 401,
    message: "Authentification requise.",
  },
  INTERNAL: {
    status: 500,
    message: "Une erreur interne est survenue.",
  },
} as const

export const base = oc.errors(baseErrors)

export type BaseErrorCode = keyof typeof baseErrors
