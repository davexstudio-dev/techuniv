// @vitest-environment node
import { beforeEach, describe, expect, it } from "vitest"

import { useDesignSystemStore } from "@/stores/design-system-store"

describe("store de la page de démonstration", () => {
  beforeEach(() => useDesignSystemStore.setState({ dark: false }))

  it("bascule le thème d'aperçu", () => {
    useDesignSystemStore.getState().toggleDark()
    expect(useDesignSystemStore.getState().dark).toBe(true)
    useDesignSystemStore.getState().toggleDark()
    expect(useDesignSystemStore.getState().dark).toBe(false)
  })
})
