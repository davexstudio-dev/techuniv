import type { Mailer } from "./mail"
import type { RateLimiter } from "./rate-limit"
import type { SessionConfig } from "./session"
import type { StoragePort } from "./storage/types"

/** Politiques de limitation : leur nom préfixe la clé du compteur. */
export const RATE_POLICIES = {
  defaut: { max: 30, windowSeconds: 60 },
  soumission: { max: 5, windowSeconds: 10 * 60 },
  connexion: { max: 5, windowSeconds: 15 * 60 },
  "mail-destinataire": { max: 3, windowSeconds: 24 * 60 * 60 },
} as const

export type RatePolicy = keyof typeof RATE_POLICIES

export type Context = {
  /** Identifiant du client pour la limitation de débit (adresse IP si connue). */
  clientKey: string
  rateLimiters: Record<RatePolicy, RateLimiter>
  config: SessionConfig
  storage: StoragePort
  mailer: Mailer
  /** Horloge injectable (expiration de session). */
  now: () => number
  /** En-têtes de la requête (lecture du cookie). */
  reqHeaders: Headers
  /** En-têtes de réponse, fournis par `ResponseHeadersPlugin` (pose du cookie). */
  resHeaders?: Headers
}

/**
 * `x-vercel-forwarded-for` est posé par Vercel ; `x-forwarded-for` est forgeable, donc dernier recours.
 * Sans aucun de ces en-têtes (hors Vercel), les clients partagent le compteur « anonymous » :
 * des essais répétés peuvent alors bloquer la connexion pendant 15 minutes.
 */
export function clientKeyFrom(headers: Headers): string {
  return (
    headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim() ||
    headers.get("x-real-ip") ||
    headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "anonymous"
  )
}
