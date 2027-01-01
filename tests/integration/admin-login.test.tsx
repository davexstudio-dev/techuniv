import { ORPCError } from "@orpc/client"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { beforeEach, describe, expect, it, vi } from "vitest"

const login = vi.fn()
const goTo = vi.fn()
vi.mock("@/lib/orpc", () => ({ api: { admin: { login: (input: unknown) => login(input) } } }))
vi.mock("@/lib/navigate", () => ({ goTo: (url: string) => goTo(url) }))

import AdminLogin from "@/app/admin/login/page"

async function submit(password: string) {
  render(
    <QueryClientProvider client={new QueryClient()}>
      <AdminLogin />
    </QueryClientProvider>,
  )
  await userEvent.type(screen.getByLabelText("E-mail"), "admin@example.com")
  await userEvent.type(screen.getByLabelText("Mot de passe"), password)
  await userEvent.click(screen.getByRole("button", { name: "Se connecter" }))
}

describe("Page de connexion", () => {
  beforeEach(() => vi.clearAllMocks())

  it("envoie le mot de passe puis ouvre l'administration", async () => {
    login.mockResolvedValue({ ok: true })
    await submit("un-mot-de-passe")
    expect(login).toHaveBeenCalledWith({
      email: "admin@example.com",
      password: "un-mot-de-passe",
    })
    await waitFor(() => expect(goTo).toHaveBeenCalledWith("/admin"))
  })

  it("annonce le refus sur le champ, sans dire ce qui est faux", async () => {
    login.mockRejectedValue(new ORPCError("UNAUTHORIZED", { defined: true, status: 401 }))
    await submit("faux")
    expect(await screen.findByRole("alert")).toHaveTextContent("Identifiants incorrects.")
    expect(screen.getByLabelText("Mot de passe")).toHaveAttribute("aria-invalid", "true")
    expect(goTo).not.toHaveBeenCalled()
  })

  it("explique comment retrouver un mot de passe oublié", async () => {
    render(
      <QueryClientProvider client={new QueryClient()}>
        <AdminLogin />
      </QueryClientProvider>,
    )
    await userEvent.click(screen.getByRole("button", { name: "Mot de passe oublié ?" }))
    expect(screen.getByRole("status")).toHaveTextContent("configuration de l'hébergement")
  })
})
