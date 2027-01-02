// @vitest-environment node
import { describe, expect, it } from "vitest"

import { getMemory, resetMemory } from "@/server/memory"
import { createMemoryStorage } from "@/server/storage/memory"
import { describeStorageContract } from "../contract/storage"

describeStorageContract("mémoire", createMemoryStorage)

describe("stockage et mail partagés", () => {
  it("deux accès successifs partagent les mêmes données, `resetMemory` les vide", async () => {
    resetMemory()
    await getMemory().storage.commentStore.create({
      postSlug: "a",
      authorName: "Awa",
      body: "Merci",
    })
    await expect(getMemory().storage.commentStore.listPending()).resolves.toHaveLength(1)
    resetMemory()
    await expect(getMemory().storage.commentStore.listPending()).resolves.toHaveLength(0)
  })
})
