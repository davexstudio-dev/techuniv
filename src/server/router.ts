import { implement } from "@orpc/server"
import { deleteCookie, getCookie, setCookie } from "@orpc/server/helpers"

import type { Context, RatePolicy } from "./context"
import { contract } from "./contract"
import {
  cookieAttributes,
  openSession,
  readSession,
  SESSION_COOKIE,
  SESSION_TTL_SECONDS,
} from "./session"

const os = implement(contract).$context<Context>()

/** Middleware : limite le débit par client, selon une politique nommée. */
const rateLimited = (policy: RatePolicy) =>
  os.middleware(async ({ context, next, errors }) => {
    const { success, retryAfterSeconds } = await context.rateLimiters[policy].limit(
      `${policy}:${context.clientKey}`,
    )
    if (!success) {
      throw errors.RATE_LIMITED({ data: { retryAfterSeconds } })
    }
    return next()
  })

/** Middleware d'administration : refuse toute opération sans session valide. */
const adminOnly = os.middleware(async ({ context, next, errors }) => {
  const token = getCookie(context.reqHeaders, SESSION_COOKIE)
  const expiresAt = await readSession(token, context.config, context.now())
  if (expiresAt === null) throw errors.UNAUTHORIZED()
  return next({ context: { sessionExpiresAt: expiresAt } })
})

const admin = {
  login: os.admin.login
    .use(rateLimited("connexion"))
    .handler(async ({ context, input, errors }) => {
      const token = await openSession(input, context.config, context.now())
      // Même refus, que les identifiants soient faux ou l'administration non configurée.
      if (!token) throw errors.UNAUTHORIZED()
      setCookie(context.resHeaders, SESSION_COOKIE, token, {
        ...cookieAttributes(context.config),
        maxAge: SESSION_TTL_SECONDS,
      })
      return { ok: true as const }
    }),
  logout: os.admin.logout.use(rateLimited("defaut")).handler(async ({ context }) => {
    deleteCookie(context.resHeaders, SESSION_COOKIE, cookieAttributes(context.config))
    return { ok: true as const }
  }),
  session: os.admin.session
    .use(rateLimited("defaut"))
    .use(adminOnly)
    .handler(async ({ context }) => ({
      expiresAt: new Date(context.sessionExpiresAt).toISOString(),
    })),
}

const health = {
  check: os.health.check.use(rateLimited("defaut")).handler(async () => ({
    status: "ok" as const,
    time: new Date().toISOString(),
  })),
}

export const router = os.router({ admin, health })
