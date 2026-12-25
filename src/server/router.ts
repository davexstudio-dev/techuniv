import { implement } from "@orpc/server"

import type { Context } from "./context"
import { contract } from "./contract"

const os = implement(contract).$context<Context>()

/** Middleware : limite le débit par client avant toute opération. */
const rateLimited = os.middleware(async ({ context, next, errors }) => {
  const { success, retryAfterSeconds } = await context.rateLimiter.limit(context.clientKey)
  if (!success) {
    throw errors.RATE_LIMITED({ data: { retryAfterSeconds } })
  }
  return next()
})

const health = {
  check: os.health.check.use(rateLimited).handler(async () => ({
    status: "ok" as const,
    time: new Date().toISOString(),
  })),
}

export const router = os.router({ health })
