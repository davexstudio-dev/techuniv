// @vitest-environment node
import { afterEach, describe, expect, it, vi } from "vitest"

import { supabaseEnv } from "@/lib/supabase/env"

describe("supabaseEnv", () => {
  afterEach(() => vi.unstubAllEnvs())

  it("renvoie l'URL et la clé publique quand elles sont valides", () => {
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "https://exemple.supabase.co")
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", "sb_publishable_test")
    expect(supabaseEnv()).toEqual({
      url: "https://exemple.supabase.co",
      publishableKey: "sb_publishable_test",
    })
  })

  it("échoue avec un message clair quand les variables manquent", () => {
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "")
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", "")
    expect(() => supabaseEnv()).toThrow(/Supabase non configuré/)
  })

  it("refuse une URL invalide", () => {
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "pas-une-url")
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", "sb_publishable_test")
    expect(() => supabaseEnv()).toThrow(/Supabase non configuré/)
  })
})
