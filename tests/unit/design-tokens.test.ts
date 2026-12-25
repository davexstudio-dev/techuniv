import { readdirSync, readFileSync, statSync } from "node:fs"
import { join } from "node:path"
import { describe, expect, it } from "vitest"

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name)
    return statSync(path).isDirectory() ? files(path) : /\.tsx$/.test(name) ? [path] : []
  })
}

// Couleurs de la palette Tailwind en dur, ou valeurs hexadécimales : tout passe par les jetons du design system.
const HARD_CODED = /\b(?:bg|text|border|ring|fill|stroke)-(?:white|black|(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-\d{2,3})\b|#[0-9a-fA-F]{6}\b/

describe("design tokens", () => {
  const pages = [...files("src/app"), ...files("src/components/templates"), ...files("src/components/organisms"), ...files("src/components/molecules")]
  it.each(pages.filter((p) => !p.includes("BlurText") && !p.includes("design-system")))("%s n'utilise pas de couleur en dur", (path) => {
    expect(readFileSync(path, "utf8")).not.toMatch(HARD_CODED)
  })
})
