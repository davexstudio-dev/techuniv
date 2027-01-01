"use client"

import { ArrowRight01Icon, Delete02Icon, PlusSignIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { useEffect, useState } from "react"

import { Button } from "@/components/atoms/button"
import { Showcase } from "@/components/molecules/showcase"

const variants = [
  ["default", "Principal"],
  ["secondary", "Secondaire"],
  ["outline", "Contour"],
  ["ghost", "Fantôme"],
  ["destructive", "Destructif"],
  ["link", "Lien"],
] as const

/** Bouton qui simule un envoi, pour voir le passage en chargement. */
function LoadingDemo() {
  const [loading, setLoading] = useState(false)
  useEffect(() => {
    if (!loading) return
    const timer = setTimeout(() => setLoading(false), 2000)
    return () => clearTimeout(timer)
  }, [loading])
  return (
    <Button loading={loading} loadingText="Envoi…" onClick={() => setLoading(true)}>
      Tester l&apos;envoi
    </Button>
  )
}

export function ButtonShowcases() {
  return (
    <>
      <Showcase name="Button">
        <Showcase.Title />
        <Showcase.Description>
          Les six variantes, de l&apos;action principale au lien.
        </Showcase.Description>
        <Showcase.Preview>
          {variants.map(([variant, label]) => (
            <Button key={variant} variant={variant}>
              {label}
            </Button>
          ))}
        </Showcase.Preview>
        <Showcase.End />
      </Showcase>

      <Showcase name="Tailles et icônes">
        <Showcase.Title />
        <Showcase.Description>
          Quatre hauteurs, icône avant ou après, bouton réduit à une icône, pleine largeur.
        </Showcase.Description>
        <Showcase.Preview>
          <Button size="xs">Très petit</Button>
          <Button size="sm">Petit</Button>
          <Button>Moyen</Button>
          <Button size="lg">Grand</Button>
          <Button>
            <HugeiconsIcon icon={PlusSignIcon} data-icon="inline-start" aria-hidden />
            Ajouter
          </Button>
          <Button variant="outline">
            Continuer
            <HugeiconsIcon icon={ArrowRight01Icon} data-icon="inline-end" aria-hidden />
          </Button>
          <Button size="icon" variant="outline" aria-label="Supprimer">
            <HugeiconsIcon icon={Delete02Icon} aria-hidden />
          </Button>
          <Button className="h-11 w-full text-sm">Pleine largeur, 44 px</Button>
        </Showcase.Preview>
        <Showcase.End />
      </Showcase>

      <Showcase name="Bouton désactivé">
        <Showcase.Title />
        <Showcase.Description>
          Action indisponible : atténuée et non cliquable.
        </Showcase.Description>
        <Showcase.Preview>
          {variants.map(([variant, label]) => (
            <Button key={variant} variant={variant} disabled>
              {label}
            </Button>
          ))}
        </Showcase.Preview>
        <Showcase.End />
      </Showcase>

      <Showcase name="Bouton en chargement">
        <Showcase.Title />
        <Showcase.Description>
          Indicateur et libellé d&apos;action ; un second clic est impossible.
        </Showcase.Description>
        <Showcase.Preview>
          {variants.map(([variant, label]) => (
            <Button key={variant} variant={variant} loading>
              {label}
            </Button>
          ))}
          <Button size="icon" variant="outline" loading aria-label="Suppression en cours" />
          <LoadingDemo />
        </Showcase.Preview>
        <Showcase.End />
      </Showcase>

      <Showcase name="Bouton en erreur">
        <Showcase.Title />
        <Showcase.Description>
          Après un échec : icône, bordure et message qui dit quoi faire.
        </Showcase.Description>
        <Showcase.Preview>
          <Button error aria-describedby="ds-bouton-erreur">
            Réessayer
          </Button>
          <Button error variant="outline" aria-describedby="ds-bouton-erreur">
            Réessayer
          </Button>
          <Button error variant="destructive" aria-describedby="ds-bouton-erreur">
            Réessayer la suppression
          </Button>
          <p id="ds-bouton-erreur" className="w-full text-sm text-destructive">
            L&apos;envoi a échoué. Vérifiez votre connexion, puis réessayez.
          </p>
        </Showcase.Preview>
        <Showcase.End />
      </Showcase>
    </>
  )
}
