import { expect, test } from "@playwright/test"

test("l'administration exige une connexion, puis permet de se déconnecter", async ({
  page,
  isMobile,
}) => {
  // Un compteur de limitation par projet, pour que les essais de l'un ne bloquent pas l'autre.
  await page.setExtraHTTPHeaders({ "x-real-ip": isMobile ? "10.0.0.2" : "10.0.0.1" })
  await page.goto("/")
  await page.getByRole("link", { name: "Administration" }).click()
  await expect(page).toHaveURL(/\/admin\/login$/)
  await page.getByLabel("E-mail").fill(process.env.ADMIN_EMAIL ?? "")
  await page.getByLabel("Mot de passe").fill("mauvais-mot-de-passe")
  await page.getByRole("button", { name: "Se connecter" }).click()
  await expect(page.getByText("Identifiants incorrects.")).toBeVisible()
  await page.getByLabel("Mot de passe").fill(process.env.ADMIN_PASSWORD ?? "")
  await page.getByRole("button", { name: "Se connecter" }).click()
  await expect(page).toHaveURL(/\/admin$/)
  await expect(page.getByRole("heading", { name: "Administration", level: 1 })).toBeVisible()
  await page.getByRole("button", { name: "Menu administrateur" }).click()
  await page.getByRole("menuitem", { name: "Se déconnecter" }).click()
  await expect(page).toHaveURL(/\/admin\/login$/)
  await page.goto("/admin")
  await expect(page).toHaveURL(/\/admin\/login$/)
})

test("la démonstration utilise les champs, la bascule de thème et l'API réelle", async ({
  page,
}) => {
  await page.goto("/")
  await page.getByRole("link", { name: "Design system" }).click()
  await expect(page).toHaveURL(/\/design-system$/)
  await expect(page.getByRole("heading", { name: "Design system TECHUNIV" })).toBeVisible()
  await expect(page.getByText("API ok", { exact: true })).toBeVisible()
  await page.getByLabel("E-mail").fill("visiteur@example.com")
  await expect(page.getByLabel("E-mail")).toHaveValue("visiteur@example.com")
  await page.getByRole("checkbox", { name: "J'accepte d'être recontacté" }).check()
  await expect(page.getByRole("checkbox", { name: "J'accepte d'être recontacté" })).toBeChecked()
  await page.getByRole("button", { name: "Thème sombre" }).click()
  await expect(page.getByRole("button", { name: "Thème clair", pressed: true })).toBeVisible()
  await page.getByRole("button", { name: "Thème clair" }).click()
  await expect(page.getByRole("button", { name: "Thème sombre", pressed: false })).toBeVisible()
})
