import Link from "next/link"

import { buttonVariants } from "@/components/atoms/button"
import { isDesignSystemEnabled } from "@/lib/design-system"

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center gap-4 bg-background p-8 text-foreground">
      <h1 className="text-4xl font-bold tracking-tight">TECHUNIV</h1>
      <p className="text-lg">Micro-entreprise de développement et de formation.</p>
      <p className="text-sm text-muted-foreground">
        Base du projet : blog, réalisations, R&amp;D et formulaires arrivent ensuite.
      </p>
      <div className="flex gap-2">
        <Link href="/admin" className={buttonVariants({ variant: "outline" })}>
          Administration
        </Link>
        {isDesignSystemEnabled() && (
          <Link href="/design-system" className={buttonVariants({ variant: "link" })}>
            Design system
          </Link>
        )}
      </div>
    </main>
  )
}
