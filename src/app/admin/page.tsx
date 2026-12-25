import { Card, CardDescription, CardHeader, CardTitle } from "@/components/atoms/card"
import { AdminTemplate } from "@/components/templates/admin-template"

const sections = [
  { title: "Blog", description: "Billets et modération des commentaires." },
  { title: "Réalisations", description: "Projets présentés avec leurs démonstrations." },
  { title: "Demandes", description: "Besoins clients et demandes de formation." },
]

export default function Admin() {
  return (
    <AdminTemplate>
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Administration</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Espace réservé. L&apos;authentification sera ajoutée à l&apos;étape suivante.
        </p>
      </div>
      <section aria-label="Sections à venir" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {sections.map((section) => (
          <Card key={section.title}>
            <CardHeader>
              <CardTitle>{section.title}</CardTitle>
              <CardDescription>{section.description} Arrive prochainement.</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </section>
    </AdminTemplate>
  )
}
