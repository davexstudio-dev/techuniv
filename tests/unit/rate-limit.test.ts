// @vitest-environment node
import { describe, expect, it } from "vitest"

import {
  createMemoryRateLimiter,
  createRateLimiters,
  createUpstashRateLimiter,
  RATE_LIMIT_POLICIES,
  type RateLimitPolicy,
  upstashEnv,
} from "@/server/rate-limit"

describe("limiteur en mémoire", () => {
  it("laisse passer jusqu'au maximum puis refuse avec un délai", async () => {
    const t = 0
    const limiter = createMemoryRateLimiter({ max: 2, windowSeconds: 10 }, () => t)

    expect((await limiter.limit("a")).success).toBe(true)
    expect((await limiter.limit("a")).success).toBe(true)
    const refused = await limiter.limit("a")
    expect(refused.success).toBe(false)
    expect(refused.retryAfterSeconds).toBe(10)
  })

  it("compte chaque client séparément", async () => {
    const limiter = createMemoryRateLimiter({ max: 1, windowSeconds: 10 })
    expect((await limiter.limit("a")).success).toBe(true)
    expect((await limiter.limit("b")).success).toBe(true)
  })

  it("repart à zéro après la fenêtre", async () => {
    let t = 0
    const limiter = createMemoryRateLimiter({ max: 1, windowSeconds: 10 }, () => t)
    await limiter.limit("a")
    expect((await limiter.limit("a")).success).toBe(false)
    t = 10_000
    expect((await limiter.limit("a")).success).toBe(true)
  })
})

describe("politiques nommées de limitation", () => {
  const cases: Array<[RateLimitPolicy, number, number]> = [
    ["default", 30, 60],
    ["submission", 5, 600],
    ["login", 5, 900],
    ["mail-destinataire", 3, 86_400],
  ]

  for (const [policy, max, windowSeconds] of cases) {
    it(`applique la politique ${policy} (${max} / ${windowSeconds}s) avec horloge injectée`, async () => {
      let t = 1_000
      const limiters = createRateLimiters({ now: () => t, forceMemory: true })
      expect(RATE_LIMIT_POLICIES[policy]).toEqual({ max, windowSeconds })

      for (let i = 0; i < max; i += 1) {
        expect((await limiters[policy].limit("client")).success).toBe(true)
      }

      const refused = await limiters[policy].limit("client")
      expect(refused.success).toBe(false)
      expect(refused.retryAfterSeconds).toBe(windowSeconds)

      t += windowSeconds * 1000
      expect((await limiters[policy].limit("client")).success).toBe(true)
    })
  }

  it("préfixe les clés par politique pour éviter les collisions entre limiteurs", async () => {
    const shared = createMemoryRateLimiter({ max: 1, windowSeconds: 60 }, () => 0)
    const limiters = createRateLimiters({ backingLimiter: () => shared })

    expect((await limiters.login.limit("same-key")).success).toBe(true)
    expect((await limiters.submission.limit("same-key")).success).toBe(true)
    expect((await limiters.login.limit("same-key")).success).toBe(false)
  })
})

describe("variables Upstash", () => {
  it("accepte les noms Upstash et les noms KV_* de Vercel", () => {
    expect(upstashEnv({ UPSTASH_REDIS_REST_URL: "u", UPSTASH_REDIS_REST_TOKEN: "t" })).toEqual({
      url: "u",
      token: "t",
    })
    expect(upstashEnv({ KV_REST_API_URL: "u2", KV_REST_API_TOKEN: "t2" })).toEqual({
      url: "u2",
      token: "t2",
    })
    expect(upstashEnv({ KV_REST_API_URL: "u2" })).toBeNull()
  })

  it("lève une erreur explicite sans variable Upstash plutôt qu'une assertion non-null", () => {
    expect(() => createUpstashRateLimiter({ max: 5, windowSeconds: 60 }, undefined, {})).toThrow(
      /Upstash/i,
    )
  })
})
