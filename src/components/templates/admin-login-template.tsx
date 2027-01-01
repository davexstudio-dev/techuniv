import { Badge } from "@/components/atoms/badge"
import { Brand } from "@/components/molecules/brand"

const tasks = [
  "Modérer les commentaires du blog",
  "Qualifier les besoins clients",
  "Suivre les demandes de formation et l'envoi des mails",
]

/** Gabarit de connexion : présentation à gauche (au-dessus sur mobile), formulaire à droite. */
export function AdminLoginTemplate({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-svh flex-wrap bg-background text-foreground">
      <div className="flex flex-1 basis-96 flex-col justify-between gap-8 bg-linear-to-br from-primary/10 via-muted to-background p-6 md:p-10">
        <Brand />
        <div className="flex max-w-md flex-col items-start gap-5">
          <Badge variant="outline">Administration</Badge>
          <p className="text-3xl font-semibold tracking-tight md:text-5xl">
            Tout le suivi, <span className="text-primary">au même endroit</span>
          </p>
          <ul className="flex flex-col gap-3 text-sm">
            {tasks.map((task) => (
              <li key={task} className="flex items-center gap-3">
                <span
                  aria-hidden
                  className="flex size-6 shrink-0 items-center justify-center rounded-full bg-background font-bold text-primary"
                >
                  ✓
                </span>
                {task}
              </li>
            ))}
          </ul>
        </div>
        <p className="text-xs text-muted-foreground">Accès réservé à l&apos;administrateur.</p>
      </div>
      <main className="flex flex-1 basis-96 flex-col items-center justify-center gap-4 p-4 py-10">
        {children}
      </main>
    </div>
  )
}
