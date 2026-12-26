import { expect, test } from "@playwright/test"

test("les commandes mobiles restent accessibles et utilisables", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto("/design-system")
  const email = page.getByLabel("E-mail")
  await expect(email).toHaveCSS("font-size", "16px")
  expect((await email.boundingBox())?.height).toBeGreaterThanOrEqual(44)
  await email.focus()
  await expect(email).toBeFocused()
  expect(await email.evaluate((element) => getComputedStyle(element).boxShadow)).not.toBe("none")
  await expect(page.getByLabel("Message")).toHaveCSS("font-size", "16px")
  const primary = await page.getByRole("button", { name: "Par défaut", exact: true }).boundingBox()
  expect(primary?.height).toBeGreaterThanOrEqual(44)
  const checkbox = page.getByRole("checkbox", { name: "J'accepte d'être recontacté" })
  const box = await checkbox.boundingBox()
  expect(box?.width).toBeGreaterThanOrEqual(44)
  expect(box?.height).toBeGreaterThanOrEqual(44)
  await page.goto("/admin")
  const menu = page.getByRole("button", { name: "Menu administrateur" })
  await expect(menu).toBeVisible()
  await menu.focus()
  await page.keyboard.press("Enter")
  await expect(page.getByRole("menuitem", { name: "Retour au site" })).toBeVisible()
  const toggle = page.getByRole("button", { name: "Toggle Sidebar" })
  const toggleBox = await toggle.boundingBox()
  expect(toggleBox?.width).toBeGreaterThanOrEqual(44)
  expect(toggleBox?.height).toBeGreaterThanOrEqual(44)
})

test("l'accueil ouvre l'administration et son lien ramène au site public", async ({
  page,
  isMobile,
}) => {
  await page.goto("/")
  await expect(page.getByRole("heading", { name: "TECHUNIV", level: 1 })).toBeVisible()
  await page.getByRole("link", { name: "Administration" }).click()
  await expect(page).toHaveURL(/\/admin$/)
  await expect(page.getByRole("heading", { name: "Administration", level: 1 })).toBeVisible()
  await expect(
    page.getByText("L'authentification sera ajoutée à l'étape suivante.", { exact: false }),
  ).toBeVisible()
  if (isMobile) await page.getByRole("button", { name: "Toggle Sidebar" }).click()
  await page.getByRole("link", { name: "Site public" }).click()
  await expect(page).toHaveURL(/\/$/)
  await expect(page.getByRole("heading", { name: "TECHUNIV", level: 1 })).toBeVisible()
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
