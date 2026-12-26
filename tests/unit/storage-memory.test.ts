// @vitest-environment node
import { beforeEach, describe, expect, it } from "vitest"

import { createMemoryStorage, getMemoryStorage, resetMemoryStorage } from "@/server/storage/memory"
import { defineStorageContractTests } from "./storage-contract"

defineStorageContractTests("mémoire", () => {
  let tick = Date.parse("2026-12-26T10:00:00.000Z")
  return createMemoryStorage(() => {
    tick += 1000
    return tick
  })
})

describe("singleton mémoire sur globalThis", () => {
  beforeEach(() => {
    resetMemoryStorage()
  })

  it("partage le même stockage entre deux appels et le vide avec resetMemoryStorage", async () => {
    const s1 = getMemoryStorage()
    const s2 = getMemoryStorage()
    expect(s1).toBe(s2)

    await s1.commentStore.create({
      postSlug: "billet",
      authorName: "Alice",
      body: "Partagé",
    })
    expect(await s2.commentStore.listPending()).toHaveLength(1)

    resetMemoryStorage()
    expect(await s2.commentStore.listPending()).toHaveLength(0)
  })
})
