// @vitest-environment node
import { describe, expect, it } from "vitest"

import { clientKeyFrom, RATE_POLICIES, type RatePolicy } from "@/server/context"
import { canMailRecipient, createMemoryMailer } from "@/server/mail"
import { createMemoryRateLimiter } from "@/server/rate-limit"

const mail = { to: "awa@example.com", subject: "Reçu", html: "<p>Reçu</p>", text: "Reçu" }

describe("mail en mémoire", () => {
  it("enregistre les messages, ou échoue sur demande", async () => {
    const mailer = createMemoryMailer()
    await mailer.send(mail)
    expect(mailer.sent).toEqual([mail])
    mailer.failing = true
    await expect(mailer.send(mail)).rejects.toThrow("simulé")
    expect(mailer.sent).toHaveLength(1)
  })
})

describe("politiques de limitation", () => {
  it.each(Object.keys(RATE_POLICIES) as RatePolicy[])(
    "%s : refuse au-delà du plafond, puis reprend après le délai",
    async (policy) => {
      const { max, windowSeconds } = RATE_POLICIES[policy]
      let t = 0
      const limiter = createMemoryRateLimiter(RATE_POLICIES[policy], () => t)
      for (let i = 0; i < max; i++) expect((await limiter.limit("a")).success).toBe(true)
      expect(await limiter.limit("a")).toEqual({
        success: false,
        retryAfterSeconds: windowSeconds,
      })
      t = windowSeconds * 1000
      expect((await limiter.limit("a")).success).toBe(true)
    },
  )

  it("applique les seuils prévus", () => {
    expect(RATE_POLICIES).toEqual({
      defaut: { max: 30, windowSeconds: 60 },
      soumission: { max: 5, windowSeconds: 600 },
      connexion: { max: 5, windowSeconds: 900 },
      "mail-destinataire": { max: 3, windowSeconds: 86_400 },
    })
  })

  it("limite les mails par destinataire, sans tenir compte de la casse", async () => {
    const limiter = createMemoryRateLimiter(RATE_POLICIES["mail-destinataire"], () => 0)
    for (let i = 0; i < 3; i++) {
      await expect(canMailRecipient(limiter, "awa@example.com")).resolves.toBe(true)
    }
    await expect(canMailRecipient(limiter, " AWA@example.com")).resolves.toBe(false)
    await expect(canMailRecipient(limiter, "koffi@example.com")).resolves.toBe(true)
  })

  it("sans adresse connue, les clients partagent la clé « anonymous »", () => {
    expect(clientKeyFrom(new Headers())).toBe("anonymous")
  })
})
