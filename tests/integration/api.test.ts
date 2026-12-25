// @vitest-environment node
import { call } from "@orpc/server"
import { describe, expect, it } from "vitest"

import { createMemoryRateLimiter } from "@/server/rate-limit"
import { router } from "@/server/router"

function context(max = 5) {
  return { clientKey: "test", rateLimiter: createMemoryRateLimiter({ max, windowSeconds: 60 }) }
}

describe("API oRPC", () => {
  it("health.check répond selon le contrat", async () => {
    const result = await call(router.health.check, undefined, { context: context() })
    expect(result.status).toBe("ok")
    expect(Number.isNaN(Date.parse(result.time))).toBe(false)
  })

  it("renvoie RATE_LIMITED avec le délai quand la limite est dépassée", async () => {
    const ctx = context(1)
    await call(router.health.check, undefined, { context: ctx })
    await expect(call(router.health.check, undefined, { context: ctx })).rejects.toMatchObject({
      code: "RATE_LIMITED",
      status: 429,
      data: { retryAfterSeconds: expect.any(Number) },
    })
  })
})
