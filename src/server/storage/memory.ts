import { randomUUID } from "node:crypto"

import { type Clock, systemClock } from "../clock"
import type {
  ClientNeed,
  Comment,
  NeedPriority,
  PublicComment,
  StoragePort,
  TrainingRequest,
} from "./types"

const PRIORITY_RANK: Record<NeedPriority, number> = {
  haute: 3,
  normale: 2,
  basse: 1,
}

function toPublicComment(comment: Comment): PublicComment {
  const { authorEmail: _authorEmail, ...publicFields } = comment
  return publicFields
}

export type MemoryStoragePort = StoragePort & {
  /** Vide les trois sous-ports (réservé aux tests). */
  reset(): void
}

/** Adaptateur en mémoire du port de stockage (défaut sans Supabase et en test). */
export function createMemoryStorage(now: Clock = systemClock): MemoryStoragePort {
  const comments = new Map<string, Comment>()
  const clientNeeds = new Map<string, ClientNeed>()
  const trainingRequests = new Map<string, TrainingRequest>()

  return {
    commentStore: {
      async create(input) {
        const record: Comment = {
          id: randomUUID(),
          postSlug: input.postSlug,
          authorName: input.authorName,
          authorEmail: input.authorEmail,
          body: input.body,
          status: "pending",
          createdAt: new Date(now()).toISOString(),
        }
        comments.set(record.id, record)
        return { ...record }
      },
      async listApprovedByPost(postSlug) {
        return Array.from(comments.values())
          .filter((item) => item.postSlug === postSlug && item.status === "approved")
          .sort((a, b) => Date.parse(a.createdAt) - Date.parse(b.createdAt))
          .map(toPublicComment)
      },
      async listPending() {
        return Array.from(comments.values())
          .filter((item) => item.status === "pending")
          .sort((a, b) => Date.parse(a.createdAt) - Date.parse(b.createdAt))
          .map((item) => ({ ...item }))
      },
      async findById(id) {
        const record = comments.get(id)
        return record ? { ...record } : null
      },
      async updateStatus(id, status) {
        const record = comments.get(id)
        if (!record) return null
        const updated: Comment = { ...record, status }
        comments.set(id, updated)
        return { ...updated }
      },
    },

    clientNeedStore: {
      async create(input) {
        const record: ClientNeed = {
          id: randomUUID(),
          name: input.name,
          email: input.email,
          company: input.company,
          projectType: input.projectType,
          description: input.description,
          budgetTier: input.budgetTier,
          deadline: input.deadline,
          priority: input.priority,
          mailStatus: input.mailStatus ?? "pending",
          followUpStatus: "nouveau",
          internalNote: "",
          createdAt: new Date(now()).toISOString(),
        }
        clientNeeds.set(record.id, record)
        return { ...record }
      },
      async list() {
        return Array.from(clientNeeds.values())
          .sort((a, b) => {
            const byPriority = PRIORITY_RANK[b.priority] - PRIORITY_RANK[a.priority]
            if (byPriority !== 0) return byPriority
            return Date.parse(b.createdAt) - Date.parse(a.createdAt)
          })
          .map((item) => ({ ...item }))
      },
      async findById(id) {
        const record = clientNeeds.get(id)
        return record ? { ...record } : null
      },
      async updateMailStatus(id, mailStatus) {
        const record = clientNeeds.get(id)
        if (!record) return null
        const updated: ClientNeed = { ...record, mailStatus }
        clientNeeds.set(id, updated)
        return { ...updated }
      },
      async updateFollowUp(id, input) {
        const record = clientNeeds.get(id)
        if (!record) return null
        const updated: ClientNeed = {
          ...record,
          followUpStatus: input.followUpStatus,
          internalNote: input.internalNote,
        }
        clientNeeds.set(id, updated)
        return { ...updated }
      },
    },

    trainingRequestStore: {
      async create(input) {
        const record: TrainingRequest = {
          id: randomUUID(),
          name: input.name,
          email: input.email,
          format: input.format,
          level: input.level,
          perspectives: [...input.perspectives],
          otherPerspectiveDetail: input.otherPerspectiveDetail,
          mailStatus: input.mailStatus ?? "pending",
          createdAt: new Date(now()).toISOString(),
        }
        trainingRequests.set(record.id, record)
        return { ...record, perspectives: [...record.perspectives] }
      },
      async list() {
        return Array.from(trainingRequests.values())
          .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt))
          .map((item) => ({ ...item, perspectives: [...item.perspectives] }))
      },
      async findById(id) {
        const record = trainingRequests.get(id)
        return record ? { ...record, perspectives: [...record.perspectives] } : null
      },
      async updateMailStatus(id, mailStatus) {
        const record = trainingRequests.get(id)
        if (!record) return null
        const updated: TrainingRequest = { ...record, mailStatus }
        trainingRequests.set(id, updated)
        return { ...updated, perspectives: [...updated.perspectives] }
      },
    },

    reset() {
      comments.clear()
      clientNeeds.clear()
      trainingRequests.clear()
    },
  }
}

const STORAGE_GLOBAL_KEY = Symbol.for("techuniv.memoryStorage")

type GlobalWithStorage = typeof globalThis & {
  [STORAGE_GLOBAL_KEY]?: MemoryStoragePort
}

/** Singleton mémoire attaché à globalThis (survit au HMR et partage entre RSC et /rpc). */
export function getMemoryStorage(now: Clock = systemClock): MemoryStoragePort {
  const g = globalThis as GlobalWithStorage
  if (!g[STORAGE_GLOBAL_KEY]) {
    g[STORAGE_GLOBAL_KEY] = createMemoryStorage(now)
  }
  return g[STORAGE_GLOBAL_KEY]
}

/** Vide le singleton mémoire (réservé aux tests). */
export function resetMemoryStorage(): void {
  const g = globalThis as GlobalWithStorage
  g[STORAGE_GLOBAL_KEY]?.reset()
}
