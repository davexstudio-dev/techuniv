"use client"

import { Button } from "@/components/atoms/button"
import { CheckboxField } from "@/components/molecules/checkbox-field"
import { HoneypotField } from "@/components/molecules/honeypot-field"
import { ResponsiveList } from "@/components/molecules/responsive-list"
import { Showcase } from "@/components/molecules/showcase"
import { StatusBadge, type StatusTone } from "@/components/molecules/status-badge"

type Demande = { id: string; nom: string; sujet: string; statut: StatusTone; libelle: string }

const DEMANDES: Demande[] = [
  { id: "1", nom: "Awa Koné", sujet: "Site vitrine", statut: "info", libelle: "Nouveau" },
  { id: "2", nom: "Koffi Yao", sujet: "Application mobile", statut: "success", libelle: "Envoyé" },
  { id: "3", nom: "Mariam Traoré", sujet: "Formation React", statut: "danger", libelle: "Échec" },
]

export function FoundationShowcases() {
  return (
    <>
      <Showcase name="StatusBadge">
        <Showcase.Title level="molécule" />
        <Showcase.Description>
          Statut avec une icône et un libellé : le sens ne passe jamais par la couleur seule.
        </Showcase.Description>
        <Showcase.Preview>
          <StatusBadge tone="success" label="Envoyé" />
          <StatusBadge tone="warning" label="En attente" />
          <StatusBadge tone="info" label="Nouveau" />
          <StatusBadge tone="danger" label="Échec" />
        </Showcase.Preview>
        <Showcase.End />
      </Showcase>

      <Showcase name="ResponsiveList">
        <Showcase.Title level="molécule" />
        <Showcase.Description>
          Cartes empilées sur téléphone, tableau à partir de 768 px. Les actions restent visibles.
        </Showcase.Description>
        <Showcase.Preview>
          <ResponsiveList
            label="Demandes d'exemple"
            items={DEMANDES}
            getKey={(d) => d.id}
            columns={[
              { header: "Nom", cell: (d) => d.nom },
              { header: "Sujet", cell: (d) => d.sujet },
              { header: "Statut", cell: (d) => <StatusBadge tone={d.statut} label={d.libelle} /> },
            ]}
            actions={(d) => (
              <Button variant="outline" aria-label={`Ouvrir la demande de ${d.nom}`}>
                Ouvrir
              </Button>
            )}
          />
        </Showcase.Preview>
        <Showcase.End />
      </Showcase>

      <Showcase name="Cibles tactiles">
        <Showcase.Title level="règle" />
        <Showcase.Description>
          Sous 768 px, boutons, champs et lignes de case font au moins 44 px, sans réglage. Réduisez
          la fenêtre pour le voir.
        </Showcase.Description>
        <Showcase.Preview>
          <Button size="xs">Très petit</Button>
          <Button size="sm">Petit</Button>
          <Button>Normal</Button>
          <CheckboxField label="Recevoir une copie" />
        </Showcase.Preview>
        <Showcase.End />
      </Showcase>

      <Showcase name="HoneypotField">
        <Showcase.Title level="molécule" />
        <Showcase.Description>
          Champ-piège contre les robots, présent ci-dessous mais invisible et hors tabulation.
        </Showcase.Description>
        <Showcase.Preview>
          <p className="texte-lecture">
            La classe texte-lecture sert aux longs textes : 17 px, interligne de 1,6 et lignes
            d'environ 65 caractères.
          </p>
          <HoneypotField />
        </Showcase.Preview>
        <Showcase.End />
      </Showcase>
    </>
  )
}
