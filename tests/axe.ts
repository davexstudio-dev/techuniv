import axe from "axe-core"

/**
 * Règles axe sur un rendu jsdom. Limite : jsdom ne calcule ni couleurs ni mise en page, donc le
 * contraste est désactivé ici et contrôlé par `pnpm check:contrast` et sur les captures.
 */
export async function axeViolations(container: Element) {
  const { violations } = await axe.run(container, {
    rules: { "color-contrast": { enabled: false }, region: { enabled: false } },
  })
  return violations.map(({ id, nodes }) => ({ id, cibles: nodes.map((n) => n.html) }))
}
