import { createMemoryMailer, type MemoryMailer } from "./mail"
import { createMemoryStorage } from "./storage/memory"
import type { StoragePort } from "./storage/types"

type Memory = { storage: StoragePort; mailer: MemoryMailer }

// Attaché à `globalThis` : survit au rechargement des modules en développement et se partage
// entre le rendu serveur et le gestionnaire `/rpc` d'une même instance.
const store = globalThis as typeof globalThis & { __techunivMemory?: Memory }

export function getMemory(): Memory {
  store.__techunivMemory ??= { storage: createMemoryStorage(), mailer: createMemoryMailer() }
  return store.__techunivMemory
}

/** Réservé aux tests. */
export function resetMemory() {
  delete store.__techunivMemory
}
