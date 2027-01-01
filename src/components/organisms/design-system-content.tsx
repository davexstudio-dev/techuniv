"use client"

import { Avatar, AvatarFallback } from "@/components/atoms/avatar"
import { Badge } from "@/components/atoms/badge"
import { Checkbox } from "@/components/atoms/checkbox"
import { Input } from "@/components/atoms/input"
import { Label } from "@/components/atoms/label"
import { Skeleton } from "@/components/atoms/skeleton"
import { Textarea } from "@/components/atoms/textarea"
import { ApiStatus } from "@/components/molecules/api-status"
import BlurText from "@/components/molecules/BlurText"
import { ButtonShowcases } from "@/components/molecules/button-showcases"
import { Showcase } from "@/components/molecules/showcase"
import { DesignSystemTemplate } from "@/components/templates/design-system-template"

export function DesignSystemContent() {
  return (
    <DesignSystemTemplate>
      <ButtonShowcases />

      <Showcase name="Badge">
        <Showcase.Title />
        <Showcase.Description>
          Étiquette courte pour un statut ou une catégorie.
        </Showcase.Description>
        <Showcase.Preview>
          <Badge>Par défaut</Badge>
          <Badge variant="secondary">Secondaire</Badge>
          <Badge variant="outline">Contour</Badge>
          <Badge variant="destructive">Erreur</Badge>
        </Showcase.Preview>
        <Showcase.End />
      </Showcase>

      <Showcase name="Champs">
        <Showcase.Title />
        <Showcase.Description>
          Label, Input, Textarea et Checkbox, en état normal, en erreur et désactivé.
        </Showcase.Description>
        <Showcase.Preview>
          <div className="flex w-full max-w-sm flex-col gap-3">
            <Label htmlFor="ds-email">E-mail</Label>
            <Input id="ds-email" type="email" placeholder="vous@exemple.com" />
            <Label htmlFor="ds-msg">Message</Label>
            <Textarea id="ds-msg" placeholder="Décrivez votre besoin" />
            <Label htmlFor="ds-invalide">Téléphone</Label>
            <Input
              id="ds-invalide"
              defaultValue="07 00"
              aria-invalid
              aria-describedby="ds-invalide-erreur"
            />
            <p id="ds-invalide-erreur" className="text-sm text-destructive">
              Numéro incomplet : saisissez 10 chiffres.
            </p>
            <Input disabled aria-label="Champ désactivé" placeholder="Désactivé" />
            <div className="flex items-center gap-2">
              <Checkbox id="ds-ok" />
              <Label htmlFor="ds-ok">J&apos;accepte d&apos;être recontacté</Label>
            </div>
          </div>
        </Showcase.Preview>
        <Showcase.End />
      </Showcase>

      <Showcase name="Avatar">
        <Showcase.Title />
        <Showcase.Description>Visage ou initiales, avec repli obligatoire.</Showcase.Description>
        <Showcase.Preview>
          <Avatar>
            <AvatarFallback>TU</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarFallback>DD</AvatarFallback>
          </Avatar>
        </Showcase.Preview>
        <Showcase.End />
      </Showcase>

      <Showcase name="Skeleton">
        <Showcase.Title />
        <Showcase.Description>Espace réservé pendant un chargement.</Showcase.Description>
        <Showcase.Preview>
          <Skeleton className="h-5 w-40" />
          <Skeleton className="size-10 rounded-full" />
        </Showcase.Preview>
        <Showcase.End />
      </Showcase>

      <Showcase name="BlurText">
        <Showcase.Title level="molécule" />
        <Showcase.Description>
          Texte qui se précise à l&apos;apparition (registre @react-bits, Motion).
        </Showcase.Description>
        <Showcase.Preview>
          <BlurText text="Du code, de la formation, de la R&D." className="text-xl font-semibold" />
        </Showcase.Preview>
        <Showcase.End />
      </Showcase>

      <Showcase name="ApiStatus">
        <Showcase.Title level="molécule" />
        <Showcase.Description>
          Appelle l&apos;opération health.check du contrat oRPC via TanStack Query.
        </Showcase.Description>
        <Showcase.Preview>
          <ApiStatus />
        </Showcase.Preview>
        <Showcase.End />
      </Showcase>
    </DesignSystemTemplate>
  )
}
