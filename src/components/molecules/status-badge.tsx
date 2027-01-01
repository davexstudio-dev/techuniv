import {
  Alert02Icon,
  CancelCircleIcon,
  CheckmarkCircle02Icon,
  InformationCircleIcon,
} from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"

import { Badge } from "@/components/atoms/badge"

const TONES = {
  success: { icon: CheckmarkCircle02Icon, className: "bg-status-success-bg text-status-success" },
  warning: { icon: Alert02Icon, className: "bg-status-warning-bg text-status-warning" },
  info: { icon: InformationCircleIcon, className: "bg-status-info-bg text-status-info" },
  danger: { icon: CancelCircleIcon, className: "bg-status-danger-bg text-status-danger" },
} as const

export type StatusTone = keyof typeof TONES

/** Statut : icône propre à chaque ton et libellé explicite, jamais la couleur seule. */
export function StatusBadge({ tone, label }: { tone: StatusTone; label: string }) {
  const { icon, className } = TONES[tone]
  return (
    <Badge variant="outline" className={className} data-tone={tone}>
      <HugeiconsIcon icon={icon} strokeWidth={2} aria-hidden data-icon="inline-start" />
      {label}
    </Badge>
  )
}
