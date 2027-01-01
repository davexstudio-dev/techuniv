import type { RateLimiter } from "./rate-limit"

export type Context = {
  /** Identifiant du client pour la limitation de débit (adresse IP si connue). */
  clientKey: string
  rateLimiter: RateLimiter
}

export function clientKeyFrom(headers: Headers): string {
  return (
    headers.get("x-forwarded-for")?.split(",")[0]?.trim() || headers.get("x-real-ip") || "anonymous"
  )
}
