import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { Button } from "@/components/atoms/button"

describe("Button (atome)", () => {
  it("affiche son libellé", () => {
    render(<Button>Envoyer</Button>)
    expect(screen.getByRole("button", { name: "Envoyer" })).toBeInTheDocument()
  })

  it("est désactivable", () => {
    render(<Button disabled>Envoyer</Button>)
    expect(screen.getByRole("button", { name: "Envoyer" })).toBeDisabled()
  })
})
