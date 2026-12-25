"use client"

import { useQuery } from "@tanstack/react-query"

import { Badge } from "@/components/atoms/badge"
import { Skeleton } from "@/components/atoms/skeleton"
import { api } from "@/lib/orpc"

/** Appelle l'opération health.check du contrat et affiche l'état. */
export function ApiStatus() {
  const { data, error, isPending } = useQuery({
    queryKey: ["health"],
    queryFn: () => api.health.check(),
  })

  if (isPending) return <Skeleton className="h-5 w-28" />
  if (error) return <Badge variant="destructive">API indisponible</Badge>
  return <Badge>API {data.status}</Badge>
}
