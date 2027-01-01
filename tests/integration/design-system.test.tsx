import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import DesignSystemPage, { metadata } from "@/app/design-system/page"
import { axeViolations } from "../axe"

vi.mock("@/lib/orpc", () => ({
  api: { health: { check: async () => ({ status: "ok", time: new Date().toISOString() }) } },
}))

describe("Page /design-system", () => {
  it("n'existe pas en production", () => {
    vi.stubEnv("VERCEL_ENV", "production")
    expect(() => DesignSystemPage()).toThrow()
    vi.stubEnv("VERCEL_ENV", "preview")
    expect(() => DesignSystemPage()).not.toThrow()
    vi.unstubAllEnvs()
  })

  it("n'est pas indexée", () => {
    expect(metadata.robots).toMatchObject({ index: false, follow: false })
  })

  it("présente chaque atome et l'état de l'API", async () => {
    render(
      <QueryClientProvider client={new QueryClient()}>
        <DesignSystemPage />
      </QueryClientProvider>,
    )
    for (const name of [
      "Button",
      "Bouton désactivé",
      "Bouton en chargement",
      "Bouton en erreur",
      "Badge",
      "Champs",
      "Avatar",
      "Skeleton",
      "StatusBadge",
      "ResponsiveList",
      "Cibles tactiles",
      "HoneypotField",
    ]) {
      expect(screen.getByRole("heading", { name })).toBeInTheDocument()
    }
    expect(await screen.findByText("API ok")).toBeInTheDocument()
  })

  it("passe les règles d'accessibilité axe", async () => {
    const { container } = render(
      <QueryClientProvider client={new QueryClient()}>
        <DesignSystemPage />
      </QueryClientProvider>,
    )
    await screen.findByText("API ok")
    expect(await axeViolations(container)).toEqual([])
  }, 20_000)
})
