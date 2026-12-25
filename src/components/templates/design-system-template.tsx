"use client"

import type { ReactNode } from "react"

import { Button } from "@/components/atoms/button"
import { useDesignSystemStore } from "@/stores/design-system-store"

/** Gabarit de la page de démonstration : en-tête, bascule de thème d'aperçu, contenu. */
export function DesignSystemTemplate({ children }: { children: ReactNode }) {
  const dark = useDesignSystemStore((s) => s.dark)
  const toggleDark = useDesignSystemStore((s) => s.toggleDark)

  return (
    <div className={dark ? "dark" : undefined}>
      <div className="bg-background text-foreground min-h-screen">
        <header className="mx-auto flex max-w-5xl items-center justify-between gap-4 p-6">
          <div>
            <h1 className="text-2xl font-bold">Design system TECHUNIV</h1>
            <p className="text-muted-foreground text-sm">
              Atomes utilisés sur le site, avec leurs variantes.
            </p>
          </div>
          <Button variant="outline" onClick={toggleDark} aria-pressed={dark}>
            {dark ? "Thème clair" : "Thème sombre"}
          </Button>
        </header>
        <main className="mx-auto flex max-w-5xl flex-col gap-8 p-6 pt-0">{children}</main>
      </div>
    </div>
  )
}
