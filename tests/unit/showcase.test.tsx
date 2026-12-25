import { render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { Showcase } from "@/components/molecules/showcase"

describe("Showcase (composant composé)", () => {
  it("partage le nom avec ses sous-composants", () => {
    render(
      <Showcase name="Button">
        <Showcase.Title />
        <Showcase.Preview>aperçu</Showcase.Preview>
      </Showcase>,
    )
    expect(screen.getByRole("heading", { name: "Button" })).toBeInTheDocument()
    expect(screen.getByText("atome")).toBeInTheDocument()
  })

  it("refuse d'être utilisé hors de <Showcase>", () => {
    vi.spyOn(console, "error").mockImplementation(() => {})
    expect(() => render(<Showcase.Title />)).toThrow(/dans <Showcase>/)
  })
})
