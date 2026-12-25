import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import Home from "@/app/page"
import Admin from "@/app/admin/page"

describe("Pages publiques", () => {
  it("l'accueil présente TECHUNIV et pointe vers l'administration", () => {
    render(<Home />)
    expect(screen.getByRole("heading", { name: "TECHUNIV" })).toBeInTheDocument()
    expect(screen.getByRole("link", { name: "Administration" })).toHaveAttribute("href", "/admin")
  })

  it("l'administration affiche son titre", () => {
    render(<Admin />)
    expect(screen.getByRole("heading", { name: "Administration" })).toBeInTheDocument()
  })
})
