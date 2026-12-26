// @vitest-environment node
import { beforeEach, describe, expect, it } from "vitest"

import { createMemoryMailPort, getMemoryMailPort, resetMemoryMailPort } from "@/server/mail/memory"

describe("adaptateur de mail en mémoire", () => {
  it("enregistre les messages envoyés", async () => {
    const mail = createMemoryMailPort()
    const message = {
      to: "visiteur@example.com",
      subject: "Confirmation",
      html: "<p>Bonjour</p>",
      text: "Bonjour",
    }

    await mail.send(message)
    expect(mail.sent).toEqual([message])
  })

  it("peut être configuré pour échouer sans enregistrer le message", async () => {
    const mail = createMemoryMailPort({ failWith: new Error("SMTP indisponible") })

    await expect(
      mail.send({
        to: "visiteur@example.com",
        subject: "Test",
        html: "<p>Test</p>",
        text: "Test",
      }),
    ).rejects.toThrow("SMTP indisponible")

    expect(mail.sent).toEqual([])
  })

  it("permet d'activer puis de désactiver l'échec simulé", async () => {
    const mail = createMemoryMailPort()
    mail.setFailure(new Error("panne temporaire"))
    await expect(
      mail.send({ to: "a@example.com", subject: "S", html: "h", text: "t" }),
    ).rejects.toThrow("panne temporaire")

    mail.setFailure(null)
    await mail.send({ to: "a@example.com", subject: "S", html: "h", text: "t" })
    expect(mail.sent).toHaveLength(1)
  })
})

describe("singleton mail sur globalThis", () => {
  beforeEach(() => {
    resetMemoryMailPort()
  })

  it("partage la même instance et la réinitialise avec resetMemoryMailPort", async () => {
    const m1 = getMemoryMailPort()
    const m2 = getMemoryMailPort()
    expect(m1).toBe(m2)

    await m1.send({ to: "x@example.com", subject: "S", html: "h", text: "t" })
    expect(m2.sent).toHaveLength(1)

    m1.setFailure(new Error("boom"))
    resetMemoryMailPort()
    expect(m2.sent).toHaveLength(0)
    await m2.send({ to: "y@example.com", subject: "S", html: "h", text: "t" })
    expect(m2.sent).toHaveLength(1)
  })
})
