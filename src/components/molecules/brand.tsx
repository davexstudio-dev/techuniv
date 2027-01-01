import Link from "next/link"

/** Marque TECHUNIV pour l'en-tête de la barre latérale. */
export function Brand() {
  return (
    <Link
      href="/"
      className="flex items-center gap-2 font-semibold tracking-tight max-md:min-h-11"
      aria-label="TECHUNIV, retour à l'accueil"
    >
      <span
        aria-hidden
        className="flex size-6 items-center justify-center bg-primary text-xs font-bold text-primary-foreground"
      >
        T
      </span>
      <span className="group-data-[collapsible=icon]:hidden">TECHUNIV</span>
    </Link>
  )
}
