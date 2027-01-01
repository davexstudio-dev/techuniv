import { describe, expect, it } from "vitest"

import type { NewClientNeed, StoragePort } from "@/server/storage/types"

const need: NewClientNeed = {
  name: "Awa",
  email: "awa@example.com",
  projectType: "web",
  description: "Une application de suivi de commandes pour la boutique.",
  budget: "500k-2m",
  deadline: "flexible",
  priority: "normal",
}

/** Contrat du port de stockage, à exécuter sur chaque adaptateur. */
export function describeStorageContract(name: string, create: () => StoragePort) {
  describe(`port de stockage (${name})`, () => {
    it("commentaires : en attente, puis listé seulement s'il est approuvé", async () => {
      const { commentStore } = create()
      const first = await commentStore.create({ postSlug: "a", authorName: "Awa", body: "Un" })
      const second = await commentStore.create({ postSlug: "a", authorName: "Koffi", body: "Deux" })
      expect(first.status).toBe("pending")
      await expect(commentStore.listApproved("a")).resolves.toEqual([])
      await commentStore.setStatus(first.id, "approved")
      await commentStore.setStatus(second.id, "rejected")
      await expect(commentStore.listApproved("a")).resolves.toMatchObject([{ id: first.id }])
      await expect(commentStore.listApproved("b")).resolves.toEqual([])
      await expect(commentStore.listPending()).resolves.toEqual([])
      await expect(commentStore.setStatus("inconnu", "approved")).resolves.toBeNull()
    })

    it("besoins : tri par priorité puis du plus récent, suivi et état du mail", async () => {
      const { clientNeedStore } = create()
      const old = await clientNeedStore.create(need)
      const urgent = await clientNeedStore.create({ ...need, priority: "high" })
      const recent = await clientNeedStore.create(need)
      expect(old).toMatchObject({ followUp: "new", note: "", mailStatus: "pending" })
      const ids = (await clientNeedStore.list()).map((entry) => entry.id)
      expect(ids).toEqual([urgent.id, recent.id, old.id])
      await clientNeedStore.setMailStatus(old.id, "failed")
      await expect(
        clientNeedStore.setFollowUp(old.id, { followUp: "analysis", note: "À rappeler" }),
      ).resolves.toMatchObject({ followUp: "analysis", note: "À rappeler", mailStatus: "failed" })
      await expect(clientNeedStore.setMailStatus("inconnu", "sent")).resolves.toBeNull()
    })

    it("formations : du plus récent au plus ancien, état du mail", async () => {
      const { trainingRequestStore } = create()
      const input = {
        name: "Awa",
        email: "awa@example.com",
        format: "online",
        level: "beginner",
        perspectives: ["new-skills"],
      } satisfies Parameters<typeof trainingRequestStore.create>[0]
      const first = await trainingRequestStore.create(input)
      const second = await trainingRequestStore.create(input)
      await trainingRequestStore.setMailStatus(first.id, "sent")
      await expect(trainingRequestStore.list()).resolves.toMatchObject([
        { id: second.id, mailStatus: "pending" },
        { id: first.id, mailStatus: "sent" },
      ])
      await expect(trainingRequestStore.setMailStatus("inconnu", "sent")).resolves.toBeNull()
    })
  })
}
