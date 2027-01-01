import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"

import { Button } from "@/components/atoms/button"

describe("Button : états", () => {
  it("en chargement : annonce, bloque clic et envoi, garde le focus", async () => {
    const onClick = vi.fn()
    const onSubmit = vi.fn((event: React.FormEvent) => event.preventDefault())
    render(
      <form onSubmit={onSubmit}>
        <Button type="submit" loading loadingText="Envoi…" onClick={onClick}>
          Envoyer
        </Button>
      </form>,
    )
    const button = screen.getByRole("button", { name: "Envoi…" })
    expect(button).toHaveAttribute("aria-busy", "true")
    expect(button).toHaveAttribute("aria-disabled", "true")
    await userEvent.tab()
    expect(button).toHaveFocus()
    await userEvent.click(button)
    await userEvent.keyboard("{Enter}")
    expect(onClick).not.toHaveBeenCalled()
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it("en erreur : marque le bouton et ajoute une icône, sans changer son nom", () => {
    render(<Button error>Réessayer</Button>)
    const button = screen.getByRole("button", { name: "Réessayer" })
    expect(button).toHaveAttribute("data-error")
    expect(button.querySelector("svg")).not.toBeNull()
  })

  it("désactivé : attribut natif", () => {
    render(<Button disabled>Envoyer</Button>)
    expect(screen.getByRole("button", { name: "Envoyer" })).toBeDisabled()
  })
})
