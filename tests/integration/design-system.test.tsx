import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { render, screen } from "@testing-library/react"
import { beforeAll, describe, expect, it, vi } from "vitest"

import DesignSystemPage, { metadata } from "@/app/design-system/page"

vi.mock("@/lib/orpc", () => ({
  api: { health: { check: async () => ({ status: "ok", time: new Date().toISOString() }) } },
}))

beforeAll(() => {
  class IO {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  vi.stubGlobal("IntersectionObserver", IO)
})

describe("Page /design-system", () => {
  it("n'est pas indexée", () => {
    expect(metadata.robots).toMatchObject({ index: false, follow: false })
  })

  it("présente chaque atome et l'état de l'API", async () => {
    render(
      <QueryClientProvider client={new QueryClient()}>
        <DesignSystemPage />
      </QueryClientProvider>,
    )
    for (const name of ["Button", "Badge", "Champs", "Avatar", "Skeleton"]) {
      expect(screen.getByRole("heading", { name })).toBeInTheDocument()
    }
    expect(await screen.findByText("API ok")).toBeInTheDocument()
  })
})
