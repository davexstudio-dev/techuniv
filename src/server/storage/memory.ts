import type { ClientNeed, Comment, Priority, StoragePort, TrainingRequest } from "./types"

const PRIORITY_ORDER: Record<Priority, number> = { high: 0, normal: 1, low: 2 }

/** Modifie l'entrée `id` et en renvoie une copie, ou `null` si elle n'existe pas. */
function patch<T extends { id: string }>(items: T[], id: string, values: Partial<T>): T | null {
  const item = items.find((entry) => entry.id === id)
  if (!item) return null
  Object.assign(item, values)
  return structuredClone(item)
}

/** Adaptateur en mémoire : données perdues au redémarrage. Les lectures renvoient des copies. */
export function createMemoryStorage(now: () => number = Date.now): StoragePort {
  const comments: Comment[] = []
  const needs: ClientNeed[] = []
  const trainings: TrainingRequest[] = []
  const meta = () => ({ id: crypto.randomUUID(), createdAt: new Date(now()).toISOString() })

  // Les tableaux sont en ordre d'arrivée : il départage les entrées créées à la même milliseconde.
  return {
    commentStore: {
      async create(input) {
        const comment: Comment = { ...structuredClone(input), ...meta(), status: "pending" }
        comments.push(comment)
        return structuredClone(comment)
      },
      async listApproved(postSlug) {
        return structuredClone(
          comments.filter((c) => c.postSlug === postSlug && c.status === "approved"),
        )
      },
      async listPending() {
        return structuredClone(comments.filter((c) => c.status === "pending"))
      },
      async setStatus(id, status) {
        return patch(comments, id, { status })
      },
    },
    clientNeedStore: {
      async create(input) {
        const need: ClientNeed = {
          ...structuredClone(input),
          ...meta(),
          mailStatus: "pending",
          followUp: "new",
          note: "",
        }
        needs.push(need)
        return structuredClone(need)
      },
      async list() {
        return structuredClone(
          needs
            .toReversed()
            .sort((a, b) => PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority]),
        )
      },
      async setMailStatus(id, mailStatus) {
        return patch(needs, id, { mailStatus })
      },
      async setFollowUp(id, update) {
        return patch(needs, id, update)
      },
    },
    trainingRequestStore: {
      async create(input) {
        const request: TrainingRequest = {
          ...structuredClone(input),
          ...meta(),
          mailStatus: "pending",
        }
        trainings.push(request)
        return structuredClone(request)
      },
      async list() {
        return structuredClone(trainings.toReversed())
      },
      async setMailStatus(id, mailStatus) {
        return patch(trainings, id, { mailStatus })
      },
    },
  }
}
