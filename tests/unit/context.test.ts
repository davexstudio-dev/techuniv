// @vitest-environment node
import { beforeEach, describe, expect, it } from "vitest"

import { clientKeyFrom, createMemoryContext, resetMemory } from "@/server/context"

describe("clientKeyFrom", () => {
  it("donne priorité à x-vercel-forwarded-for sur x-real-ip et x-forwarded-for", () => {
    const headers = new Headers({
      "x-vercel-forwarded-for": "203.0.113.10, 10.0.0.1",
      "x-real-ip": "198.51.100.2",
      "x-forwarded-for": "192.0.2.99",
    })
    expect(clientKeyFrom(headers)).toBe("203.0.113.10")
  })

  it("utilise x-real-ip avant x-forwarded-for quand l'en-tête Vercel est absent", () => {
    const headers = new Headers({
      "x-real-ip": "198.51.100.2",
      "x-forwarded-for": "192.0.2.99",
    })
    expect(clientKeyFrom(headers)).toBe("198.51.100.2")
  })

  it("se replie sur le premier élément de x-forwarded-for en dernier recours", () => {
    const headers = new Headers({
      "x-forwarded-for": " 192.0.2.99 , 10.0.0.1 ",
    })
    expect(clientKeyFrom(headers)).toBe("192.0.2.99")
  })

  it("se replie sur anonymous quand aucun en-tête d'adresse n'est présent", () => {
    expect(clientKeyFrom(new Headers())).toBe("anonymous")
  })

  it("empêche un x-forwarded-for forgé de contourner la limite login (5 / 15 min)", async () => {
    const ctx = createMemoryContext({ now: () => 0 })

    for (let i = 0; i < 5; i += 1) {
      const key = clientKeyFrom(
        new Headers({
          "x-vercel-forwarded-for": "203.0.113.42",
          "x-forwarded-for": `192.0.2.${i}`,
        }),
      )
      expect((await ctx.rateLimiters.login.limit(key)).success).toBe(true)
    }

    const spoofedKey = clientKeyFrom(
      new Headers({
        "x-vercel-forwarded-for": "203.0.113.42",
        "x-forwarded-for": "198.51.100.250",
      }),
    )
    const refused = await ctx.rateLimiters.login.limit(spoofedKey)
    expect(refused.success).toBe(false)
    expect(refused.retryAfterSeconds).toBe(900)
  })
})

describe("contexte mémoire et singletons partagés", () => {
  beforeEach(() => {
    resetMemory()
  })

  it("partage le stockage et le mail entre deux contextes et resetMemory les vide", async () => {
    const c1 = createMemoryContext({ shared: true })
    const c2 = createMemoryContext({ shared: true })

    await c1.commentStore.create({
      postSlug: "billet",
      authorName: "Test",
      body: "Bonjour",
    })
    await c1.mail.send({ to: "a@example.com", subject: "S", html: "h", text: "t" })

    expect(await c2.commentStore.listPending()).toHaveLength(1)
    expect(c2.mail.sent).toHaveLength(1)

    resetMemory()
    expect(await c2.commentStore.listPending()).toHaveLength(0)
    expect(c2.mail.sent).toHaveLength(0)
  })

  it("expose une horloge injectable", () => {
    const fixed = Date.parse("2027-01-09T10:00:00.000Z")
    const ctx = createMemoryContext({ now: () => fixed })
    expect(ctx.now()).toBe(fixed)
  })
})
