// @vitest-environment node
import { call } from "@orpc/server"
import { describe, expect, it } from "vitest"

import { type Context, RATE_POLICIES } from "@/server/context"
import { createMemoryMailer } from "@/server/mail"
import { createMemoryRateLimiter } from "@/server/rate-limit"
import { router } from "@/server/router"
import { SESSION_COOKIE } from "@/server/session"
import { createMemoryStorage } from "@/server/storage/memory"

const PASSWORD = "un-mot-de-passe-de-test"
const SECRET = "s".repeat(32)
const EMAIL = "admin@example.com"

function context(overrides: Partial<Context> & { max?: number } = {}) {
  const clock = { t: Date.parse("2027-01-01T08:00:00Z") }
  const now = () => clock.t
  const limiter = (policy: keyof typeof RATE_POLICIES) =>
    createMemoryRateLimiter(
      { ...RATE_POLICIES[policy], ...(overrides.max ? { max: overrides.max } : {}) },
      now,
    )
  const ctx: Context = {
    clientKey: "test",
    rateLimiters: {
      defaut: limiter("defaut"),
      soumission: limiter("soumission"),
      connexion: limiter("connexion"),
      "mail-destinataire": limiter("mail-destinataire"),
    },
    storage: createMemoryStorage(now),
    mailer: createMemoryMailer(),
    config: {
      adminEmail: EMAIL,
      adminPassword: PASSWORD,
      adminSessionSecret: SECRET,
      secureCookies: false,
    },
    now,
    reqHeaders: new Headers(),
    resHeaders: new Headers(),
    ...overrides,
  }
  return { ctx, clock }
}

const cookieOf = (ctx: Context) => ctx.resHeaders!.get("set-cookie")!
const withCookie = (ctx: Context, cookie: string) => ({
  ...ctx,
  reqHeaders: new Headers({ cookie: cookie.split(";")[0]! }),
})

async function login(ctx: Context, password = PASSWORD, email = EMAIL) {
  return call(router.admin.login, { email, password }, { context: ctx })
}

describe("API oRPC", () => {
  it("health.check répond selon le contrat", async () => {
    const result = await call(router.health.check, undefined, { context: context().ctx })
    expect(result.status).toBe("ok")
    expect(Number.isNaN(Date.parse(result.time))).toBe(false)
  })

  it("renvoie RATE_LIMITED avec le délai quand la limite est dépassée", async () => {
    const { ctx } = context({ max: 1 })
    await call(router.health.check, undefined, { context: ctx })
    await expect(call(router.health.check, undefined, { context: ctx })).rejects.toMatchObject({
      code: "RATE_LIMITED",
      status: 429,
      data: { retryAfterSeconds: expect.any(Number) },
    })
  })
})

describe("Administration : session", () => {
  it("une connexion correcte pose un cookie protégé de 8 heures et donne accès", async () => {
    const { ctx } = context()
    await expect(login(ctx)).resolves.toEqual({ ok: true })
    const cookie = cookieOf(ctx)
    expect(cookie).toContain(`${SESSION_COOKIE}=`)
    expect(cookie).toMatch(/HttpOnly/i)
    expect(cookie).toMatch(/SameSite=Strict/i)
    expect(cookie).toMatch(/Max-Age=28800/i)
    expect(cookie).not.toMatch(/Secure/i)
    await expect(
      call(router.admin.session, undefined, { context: withCookie(ctx, cookie) }),
    ).resolves.toEqual({ expiresAt: "2027-01-01T16:00:00.000Z" })
  })

  it("le cookie est `secure` en production", async () => {
    const { ctx } = context({
      config: {
        adminEmail: EMAIL,
        adminPassword: PASSWORD,
        adminSessionSecret: SECRET,
        secureCookies: true,
      },
    })
    await login(ctx)
    expect(cookieOf(ctx)).toMatch(/Secure/i)
  })

  it.each([
    ["un mot de passe faux", "un-mot-de-passe-de-tesT"],
    ["un mot de passe trop court", "un"],
    ["un mot de passe trop long", `${PASSWORD}-et-plus`],
  ])("refuse %s sans poser de cookie", async (_, password) => {
    const { ctx } = context()
    await expect(login(ctx, password)).rejects.toMatchObject({ code: "UNAUTHORIZED" })
    expect(ctx.resHeaders!.get("set-cookie")).toBeNull()
  })

  it("refuse un e-mail faux, sans tenir compte de la casse d'un e-mail juste", async () => {
    const { ctx } = context()
    await expect(login(ctx, PASSWORD, "autre@example.com")).rejects.toMatchObject({
      code: "UNAUTHORIZED",
    })
    await expect(login(ctx, PASSWORD, " Admin@Example.com ")).resolves.toEqual({ ok: true })
  })

  it.each([
    ["sans e-mail", { adminPassword: PASSWORD, adminSessionSecret: SECRET }],
    ["sans mot de passe", { adminEmail: EMAIL, adminSessionSecret: SECRET }],
    ["sans secret", { adminPassword: PASSWORD }],
    [
      "avec un secret trop court",
      { adminEmail: EMAIL, adminPassword: PASSWORD, adminSessionSecret: "court" },
    ],
    [
      "avec la valeur d'exemple",
      { adminEmail: EMAIL, adminPassword: "change-me", adminSessionSecret: SECRET },
    ],
  ])("refuse toute connexion %s", async (_, config) => {
    const { ctx } = context({ config: { ...config, secureCookies: false } })
    const password = "adminPassword" in config ? config.adminPassword : PASSWORD
    await expect(login(ctx, password)).rejects.toMatchObject({ code: "UNAUTHORIZED" })
  })

  it("limite les essais à 5 par 15 minutes, puis rouvre", async () => {
    const { ctx, clock } = context()
    for (let i = 0; i < 5; i++) {
      await expect(login(ctx, "faux")).rejects.toMatchObject({ code: "UNAUTHORIZED" })
    }
    await expect(login(ctx)).rejects.toMatchObject({
      code: "RATE_LIMITED",
      data: { retryAfterSeconds: 900 },
    })
    clock.t += 15 * 60 * 1000
    await expect(login(ctx)).resolves.toEqual({ ok: true })
  })

  it("refuse l'absence de cookie, un cookie falsifié et un cookie expiré", async () => {
    const { ctx, clock } = context()
    const refused = (c: Context) =>
      expect(call(router.admin.session, undefined, { context: c })).rejects.toMatchObject({
        code: "UNAUTHORIZED",
      })
    await refused(ctx)
    await login(ctx)
    const valid = cookieOf(ctx).split(";")[0]!
    const signature = valid.slice(valid.lastIndexOf("."))
    await refused(withCookie(ctx, `${SESSION_COOKIE}=${clock.t * 2}${signature}`))
    clock.t += 8 * 60 * 60 * 1000
    await refused(withCookie(ctx, valid))
  })

  it("la déconnexion renvoie un cookie supprimé", async () => {
    const { ctx } = context()
    await call(router.admin.logout, undefined, { context: ctx })
    expect(cookieOf(ctx)).toMatch(new RegExp(`^${SESSION_COOKIE}=;.*Max-Age=0`, "i"))
  })
})

describe("Validation", () => {
  it("un échec de schéma est un BAD_REQUEST avec les champs fautifs", async () => {
    await expect(login(context().ctx, "", "")).rejects.toMatchObject({
      code: "BAD_REQUEST",
      data: {
        issues: expect.arrayContaining([
          expect.objectContaining({ path: ["email"] }),
          expect.objectContaining({ path: ["password"] }),
        ]),
      },
    })
  })
})
