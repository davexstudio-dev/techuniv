import { Ratelimit } from "@upstash/ratelimit"
import { Redis } from "@upstash/redis"

import { type Clock, systemClock } from "../clock"

export type RateLimitResult = { success: boolean; retryAfterSeconds: number }

export interface RateLimiter {
  limit(key: string): Promise<RateLimitResult>
}

export type RateLimitOptions = { max: number; windowSeconds: number }

/** Politiques nommées de limitation de débit partagées par le routeur et les mails. */
export const RATE_LIMIT_POLICIES = {
  default: { max: 30, windowSeconds: 60 },
  submission: { max: 5, windowSeconds: 10 * 60 },
  login: { max: 5, windowSeconds: 15 * 60 },
  "mail-destinataire": { max: 3, windowSeconds: 24 * 60 * 60 },
} as const satisfies Record<string, RateLimitOptions>

export type RateLimitPolicy = keyof typeof RATE_LIMIT_POLICIES

export type RateLimiters = Record<RateLimitPolicy, RateLimiter>

/** Limiteur en mémoire (fenêtre fixe). Pour les tests et le développement : sans effet réel sur Vercel. */
export function createMemoryRateLimiter(
  { max, windowSeconds }: RateLimitOptions,
  now: Clock = systemClock,
): RateLimiter {
  const hits = new Map<string, { count: number; resetAt: number }>()
  return {
    async limit(key) {
      const t = now()
      const entry = hits.get(key)
      if (!entry || entry.resetAt <= t) {
        hits.set(key, { count: 1, resetAt: t + windowSeconds * 1000 })
        return { success: true, retryAfterSeconds: 0 }
      }
      entry.count += 1
      if (entry.count > max) {
        return { success: false, retryAfterSeconds: Math.ceil((entry.resetAt - t) / 1000) }
      }
      return { success: true, retryAfterSeconds: 0 }
    },
  }
}

export type UpstashEnv = { url: string; token: string }

/** Variables Upstash : noms Upstash natifs, ou noms KV_* injectés par l'intégration Vercel. */
export function upstashEnv(
  env: Record<string, string | undefined> = process.env,
): UpstashEnv | null {
  const url = env.UPSTASH_REDIS_REST_URL ?? env.KV_REST_API_URL
  const token = env.UPSTASH_REDIS_REST_TOKEN ?? env.KV_REST_API_TOKEN
  return url && token ? { url, token } : null
}

/** Limiteur Upstash Redis : compteurs partagés entre les instances Vercel. */
export function createUpstashRateLimiter(
  { max, windowSeconds }: RateLimitOptions,
  now: Clock = systemClock,
  env: Record<string, string | undefined> = process.env,
  config?: UpstashEnv,
): RateLimiter {
  const resolved = config ?? upstashEnv(env)
  if (!resolved) {
    throw new Error(
      "Upstash non configuré : renseigner UPSTASH_REDIS_REST_URL/UPSTASH_REDIS_REST_TOKEN (ou KV_REST_API_URL/KV_REST_API_TOKEN).",
    )
  }
  const limiter = new Ratelimit({
    redis: new Redis(resolved),
    limiter: Ratelimit.slidingWindow(max, `${windowSeconds} s`),
    prefix: "techuniv:rl",
  })
  return {
    async limit(key) {
      const result = await limiter.limit(key)
      return {
        success: result.success,
        retryAfterSeconds: result.success
          ? 0
          : Math.max(1, Math.ceil((result.reset - now()) / 1000)),
      }
    },
  }
}

/** Upstash si ses variables d'environnement sont présentes (UPSTASH_* ou KV_*), sinon limiteur en mémoire. */
export function createRateLimiter(
  options: RateLimitOptions,
  now: Clock = systemClock,
  env: Record<string, string | undefined> = process.env,
): RateLimiter {
  const config = upstashEnv(env)
  if (config) {
    return createUpstashRateLimiter(options, now, env, config)
  }
  return createMemoryRateLimiter(options, now)
}

function prefixRateLimiter(policy: RateLimitPolicy, limiter: RateLimiter): RateLimiter {
  return {
    limit(key) {
      return limiter.limit(`${policy}:${key}`)
    },
  }
}

export type CreateRateLimitersOptions = {
  now?: Clock
  env?: Record<string, string | undefined>
  forceMemory?: boolean
  backingLimiter?: (policy: RateLimitPolicy, options: RateLimitOptions) => RateLimiter
}

/** Construit le jeu complet de limiteurs nommés, chacun préfixé par son nom de politique. */
export function createRateLimiters(options: CreateRateLimitersOptions = {}): RateLimiters {
  const now = options.now ?? systemClock
  const env = options.env ?? process.env
  const makeLimiter = (policy: RateLimitPolicy, policyOptions: RateLimitOptions): RateLimiter => {
    if (options.backingLimiter) {
      return options.backingLimiter(policy, policyOptions)
    }
    if (options.forceMemory) {
      return createMemoryRateLimiter(policyOptions, now)
    }
    return createRateLimiter(policyOptions, now, env)
  }

  return {
    default: prefixRateLimiter("default", makeLimiter("default", RATE_LIMIT_POLICIES.default)),
    submission: prefixRateLimiter(
      "submission",
      makeLimiter("submission", RATE_LIMIT_POLICIES.submission),
    ),
    login: prefixRateLimiter("login", makeLimiter("login", RATE_LIMIT_POLICIES.login)),
    "mail-destinataire": prefixRateLimiter(
      "mail-destinataire",
      makeLimiter("mail-destinataire", RATE_LIMIT_POLICIES["mail-destinataire"]),
    ),
  }
}
