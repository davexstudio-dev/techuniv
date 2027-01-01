// @vitest-environment node
import { describe, expect, it } from "vitest"

import { clientKeyFrom } from "@/server/context"
import { openSession, type SessionConfig } from "@/server/session"
import { adminRedirect } from "@/server/session/redirect"

const config: SessionConfig = {
  adminEmail: "admin@example.com",
  adminPassword: "un-mot-de-passe-de-test",
  adminSessionSecret: "s".repeat(32),
  secureCookies: false,
}
const EIGHT_HOURS = 8 * 60 * 60 * 1000

describe("redirection des pages d'administration", () => {
  it("sert la page avec une session valide, redirige sinon", async () => {
    const token =
      (await openSession(
        { email: "admin@example.com", password: "un-mot-de-passe-de-test" },
        config,
        0,
      )) ?? undefined
    expect(token).toBeDefined()
    await expect(adminRedirect("/admin", token, config, 1)).resolves.toBeNull()
    await expect(adminRedirect("/admin", token, config, EIGHT_HOURS)).resolves.toBe("/admin/login")
    await expect(adminRedirect("/admin/x", undefined, config, 1)).resolves.toBe("/admin/login")
    await expect(adminRedirect("/admin/login", undefined, config, 1)).resolves.toBeNull()
  })
})

describe("clé de limitation", () => {
  it("ignore un x-forwarded-for forgé quand Vercel fournit l'adresse", () => {
    const headers = new Headers({
      "x-forwarded-for": "6.6.6.6",
      "x-vercel-forwarded-for": "1.2.3.4",
    })
    expect(clientKeyFrom(headers)).toBe("1.2.3.4")
  })
})
