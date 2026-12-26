import { Ratelimit } from "@upstash/ratelimit"
import { Redis } from "@upstash/redis"

export type RateLimitResult = { success: boolean; retryAfterSeconds: number }

export interface RateLimiter {
  limit(key: string): Promise<RateLimitResult>
}

type Options = { max: number; windowSeconds: number }

/** Limiteur en mémoire (fenêtre fixe). Pour les tests et le développement : sans effet réel sur Vercel. */
export function createMemoryRateLimiter(
  { max, windowSeconds }: Options,
  now: () => number = Date.now,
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

/** Variables Upstash : noms Upstash natifs, ou noms KV_* injectés par l'intégration Vercel. */
export function upstashEnv(env: Record<string, string | undefined> = process.env) {
  const url = env.UPSTASH_REDIS_REST_URL ?? env.KV_REST_API_URL
  const token = env.UPSTASH_REDIS_REST_TOKEN ?? env.KV_REST_API_TOKEN
  return url && token ? { url, token } : null
}

/** Limiteur Upstash Redis : compteurs partagés entre les instances Vercel. */
export function createUpstashRateLimiter({ max, windowSeconds }: Options): RateLimiter {
  const limiter = new Ratelimit({
    redis: new Redis(upstashEnv()!),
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
          : Math.max(1, Math.ceil((result.reset - Date.now()) / 1000)),
      }
    },
  }
}

/** Upstash si ses variables d'environnement sont présentes (UPSTASH_* ou KV_*), sinon limiteur en mémoire. */
export function createRateLimiter(options: Options): RateLimiter {
  if (upstashEnv()) {
    return createUpstashRateLimiter(options)
  }
  return createMemoryRateLimiter(options)
}
