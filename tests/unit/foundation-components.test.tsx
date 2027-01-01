import { render, screen, within } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { Input } from "@/components/atoms/input"
import { CheckboxField } from "@/components/molecules/checkbox-field"
import { HoneypotField } from "@/components/molecules/honeypot-field"
import { ResponsiveList } from "@/components/molecules/responsive-list"
import { StatusBadge } from "@/components/molecules/status-badge"
import { axeViolations } from "../axe"

const list = (items: { id: string; nom: string }[]) => (
  <ResponsiveList
    label="Personnes"
    items={items}
    getKey={(p) => p.id}
    columns={[{ header: "Nom", cell: (p) => p.nom }]}
    actions={(p) => <button type="button">Ouvrir {p.nom}</button>}
  />
)

describe("ResponsiveList", () => {
  it("rend des cartes sous md et un tableau au-dessus, avec les mêmes actions", async () => {
    const { container } = render(list([{ id: "1", nom: "Awa" }]))
    const cards = screen.getByRole("list", { name: "Personnes" })
    const table = screen.getByRole("table", { name: "Personnes" })
    expect(cards).toHaveClass("md:hidden")
    expect(table.parentElement).toHaveClass("hidden", "md:block")
    expect(
      within(table)
        .getAllByRole("columnheader")
        .map((th) => th.textContent),
    ).toEqual(["Nom", "Actions"])
    for (const view of [cards, table]) {
      expect(within(view).getByRole("button", { name: "Ouvrir Awa" })).toBeInTheDocument()
    }
    expect(await axeViolations(container)).toEqual([])
  })

  it("annonce une liste vide", () => {
    render(list([]))
    expect(screen.getByText("Rien à afficher pour le moment.")).toBeInTheDocument()
    expect(screen.queryByRole("table")).not.toBeInTheDocument()
  })
})

describe("socle de formulaire", () => {
  it("le statut porte une icône et un libellé", () => {
    const { container } = render(<StatusBadge tone="danger" label="Échec" />)
    expect(screen.getByText("Échec")).toBeInTheDocument()
    expect(container.querySelector("svg")).toHaveAttribute("aria-hidden")
  })

  it("le champ-piège est hors écran, hors tabulation et masqué", async () => {
    const { container } = render(<HoneypotField />)
    expect(container.firstElementChild).toHaveAttribute("aria-hidden", "true")
    const input = container.querySelector("input")
    expect(input).toHaveAttribute("name", "contact_fax_confirm")
    expect(input).toHaveAttribute("tabindex", "-1")
    expect(input).toHaveAttribute("autocomplete", "off")
    expect(await axeViolations(container)).toEqual([])
  })

  it("champs et lignes de case prennent 44 px et 16 px sur mobile", async () => {
    const { container } = render(
      <>
        <Input aria-label="Nom" />
        <CheckboxField label="J'accepte" />
      </>,
    )
    expect(screen.getByRole("textbox")).toHaveClass("max-md:min-h-11", "max-md:text-base")
    expect(screen.getByText("J'accepte").closest("label")).toHaveClass("max-md:min-h-11")
    expect(screen.getByRole("checkbox", { name: "J'accepte" })).toBeInTheDocument()
    expect(await axeViolations(container)).toEqual([])
  })
})
