import { Loading03Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { cn } from "cn"

/** Indicateur de chargement décoratif : le texte voisin porte le sens. */
export function Spinner({ className }: { className?: string }) {
  return (
    <HugeiconsIcon
      icon={Loading03Icon}
      strokeWidth={2}
      aria-hidden
      data-slot="spinner"
      className={cn("size-4 animate-spin motion-reduce:animate-none", className)}
    />
  )
}
