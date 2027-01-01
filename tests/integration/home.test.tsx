import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

vi.mock("next/navigation", () => ({ usePathname: () => "/admin" }))

import Admin from "@/app/admin/page"
import Home from "@/app/page"

describe("Pages publiques", () => {
  it("l'accueil présente TECHUNIV et pointe vers l'administration", () => {
    render(<Home />)
    expect(screen.getByRole("heading", { name: "TECHUNIV" })).toBeInTheDocument()
    expect(screen.getByRole("link", { name: "Administration" })).toHaveAttribute("href", "/admin")
  })

  it("l'administration affiche son titre, son menu et ses sections", () => {
    render(
      <QueryClientProvider client={new QueryClient()}>
        <Admin />
      </QueryClientProvider>,
    )
    expect(screen.getByRole("heading", { name: "Administration" })).toBeInTheDocument()
    expect(
      screen
        .getAllByRole("link", { name: "Vue d'ensemble" })
        .some((l) => l.getAttribute("href") === "/admin"),
    ).toBe(true)
    expect(screen.getByRole("link", { name: "Site public" })).toHaveAttribute("href", "/")
    expect(screen.getByText("Blog")).toBeInTheDocument()
  })
})
