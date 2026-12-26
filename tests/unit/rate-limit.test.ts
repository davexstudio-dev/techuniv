// @vitest-environment node
import { describe, expect, it } from "vitest"

import { createMemoryRateLimiter } from "@/server/rate-limit"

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

describe("variables Upstash", () => {
  it("accepte les noms Upstash et les noms KV_* de Vercel", async () => {
    const { upstashEnv } = await import("@/server/rate-limit")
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
})
