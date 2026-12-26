import { beforeEach, describe, expect, it } from "vitest"

import type { StoragePort } from "@/server/storage/types"

/**
 * Suite de tests de contrat du port de stockage, paramétrable par adaptateur.
 * Exécutée en CI sur l'adaptateur mémoire et réutilisable contre Supabase (#13).
 */
export function defineStorageContractTests(
  name: string,
  createStorage: () => Promise<StoragePort> | StoragePort,
  reset?: () => Promise<void> | void,
) {
  describe(`StoragePort (${name})`, () => {
    let storage: StoragePort

    beforeEach(async () => {
      if (reset) await reset()
      storage = await createStorage()
    })

    describe("commentStore", () => {
      it("crée un commentaire en attente invisible publiquement", async () => {
        const created = await storage.commentStore.create({
          postSlug: "mon-billet",
          authorName: "Alice",
          authorEmail: "alice@example.com",
          body: "Super article !",
        })

        expect(created.id).toBeTruthy()
        expect(created.status).toBe("pending")
        expect(created.postSlug).toBe("mon-billet")
        expect(created.authorEmail).toBe("alice@example.com")
        expect(Number.isNaN(Date.parse(created.createdAt))).toBe(false)

        expect(await storage.commentStore.listApprovedByPost("mon-billet")).toEqual([])
        const pending = await storage.commentStore.listPending()
        expect(pending).toHaveLength(1)
        expect(pending[0]?.id).toBe(created.id)
      })

      it("expose les commentaires approuvés sans adresse e-mail et exclut les rejetés", async () => {
        const approved = await storage.commentStore.create({
          postSlug: "billet-1",
          authorName: "Bob",
          authorEmail: "bob@example.com",
          body: "Utile",
        })
        const rejected = await storage.commentStore.create({
          postSlug: "billet-1",
          authorName: "Spam",
          authorEmail: "spam@example.com",
          body: "Lien douteux",
        })
        const otherPost = await storage.commentStore.create({
          postSlug: "billet-2",
          authorName: "Claire",
          body: "Autre billet",
        })

        await storage.commentStore.updateStatus(approved.id, "approved")
        await storage.commentStore.updateStatus(rejected.id, "rejected")
        await storage.commentStore.updateStatus(otherPost.id, "approved")

        const publicList = await storage.commentStore.listApprovedByPost("billet-1")
        expect(publicList).toHaveLength(1)
        expect(publicList[0]?.id).toBe(approved.id)
        expect(publicList[0]?.authorName).toBe("Bob")
        expect("authorEmail" in (publicList[0] ?? {})).toBe(false)
        expect(await storage.commentStore.listPending()).toEqual([])
      })

      it("retourne null pour un identifiant inconnu", async () => {
        expect(await storage.commentStore.findById("inexistant")).toBeNull()
        expect(await storage.commentStore.updateStatus("inexistant", "approved")).toBeNull()
      })
    })

    describe("clientNeedStore", () => {
      it("crée un besoin avec statut initial nouveau et note vide", async () => {
        const created = await storage.clientNeedStore.create({
          name: "Marc",
          email: "marc@example.com",
          company: "Acme",
          projectType: "application_web",
          description: "Refonte complète de notre portail client avec espace dédié.",
          budgetTier: "2m_5m",
          deadline: "environ_1_mois",
          priority: "haute",
        })

        expect(created.id).toBeTruthy()
        expect(created.followUpStatus).toBe("nouveau")
        expect(created.internalNote).toBe("")
        expect(created.mailStatus).toBe("pending")
        expect(created.priority).toBe("haute")
        expect(await storage.clientNeedStore.findById(created.id)).toEqual(created)
      })

      it("trie les besoins par priorité décroissante puis par date", async () => {
        const low = await storage.clientNeedStore.create({
          name: "A",
          email: "a@example.com",
          projectType: "site_vitrine",
          description: "Petit site vitrine pour présenter notre activité locale.",
          budgetTier: "moins_500k",
          deadline: "flexible",
          priority: "basse",
        })
        const normal = await storage.clientNeedStore.create({
          name: "B",
          email: "b@example.com",
          projectType: "integration_api",
          description: "Connexion entre notre CRM et notre outil de facturation.",
          budgetTier: "500k_2m",
          deadline: "environ_3_mois",
          priority: "normale",
        })
        const high = await storage.clientNeedStore.create({
          name: "C",
          email: "c@example.com",
          projectType: "application_mobile",
          description: "Application mobile de suivi de commandes pour nos livreurs.",
          budgetTier: "plus_5m",
          deadline: "moins_2_semaines",
          priority: "haute",
        })

        const list = await storage.clientNeedStore.list()
        expect(list.map((item) => item.id)).toEqual([high.id, normal.id, low.id])
      })

      it("met à jour le suivi et l'état d'envoi du mail", async () => {
        const created = await storage.clientNeedStore.create({
          name: "Diane",
          email: "diane@example.com",
          projectType: "autre",
          description: "Audit technique de notre architecture existante avant refonte.",
          budgetTier: "500k_2m",
          deadline: "environ_1_mois",
          priority: "normale",
        })

        const mailUpdated = await storage.clientNeedStore.updateMailStatus(
          created.id,
          "rate_limited",
        )
        expect(mailUpdated?.mailStatus).toBe("rate_limited")

        const followUpUpdated = await storage.clientNeedStore.updateFollowUp(created.id, {
          followUpStatus: "en_analyse",
          internalNote: "Appel de cadrage prévu mardi.",
        })
        expect(followUpUpdated?.followUpStatus).toBe("en_analyse")
        expect(followUpUpdated?.internalNote).toBe("Appel de cadrage prévu mardi.")

        expect(await storage.clientNeedStore.updateMailStatus("inexistant", "sent")).toBeNull()
        expect(
          await storage.clientNeedStore.updateFollowUp("inexistant", {
            followUpStatus: "proposition_envoyee",
            internalNote: "",
          }),
        ).toBeNull()
      })
    })

    describe("trainingRequestStore", () => {
      it("enregistre, liste et met à jour l'état d'envoi des demandes de formation", async () => {
        const created = await storage.trainingRequestStore.create({
          name: "Élodie",
          email: "elodie@example.com",
          format: "hybride",
          level: "intermediaire",
          perspectives: ["reconversion", "autre"],
          otherPerspectiveDetail: "Lancer une boutique technique",
        })

        expect(created.id).toBeTruthy()
        expect(created.mailStatus).toBe("pending")
        expect(created.perspectives).toEqual(["reconversion", "autre"])
        expect(created.otherPerspectiveDetail).toBe("Lancer une boutique technique")

        const updated = await storage.trainingRequestStore.updateMailStatus(created.id, "failed")
        expect(updated?.mailStatus).toBe("failed")

        const list = await storage.trainingRequestStore.list()
        expect(list).toHaveLength(1)
        expect(list[0]?.id).toBe(created.id)
        expect(list[0]?.mailStatus).toBe("failed")

        expect(await storage.trainingRequestStore.findById("inexistant")).toBeNull()
        expect(await storage.trainingRequestStore.updateMailStatus("inexistant", "sent")).toBeNull()
      })
    })
  })
}
