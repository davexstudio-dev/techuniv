"use client"

import { Home01Icon, Logout01Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { useMutation } from "@tanstack/react-query"
import Link from "next/link"
import { Avatar, AvatarFallback } from "@/components/atoms/avatar"
import { Button } from "@/components/atoms/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/atoms/dropdown-menu"
import { goTo } from "@/lib/navigate"
import { api } from "@/lib/orpc"

/** Menu de l'utilisateur de l'administration, avec la déconnexion. */
export function AdminUserMenu() {
  const logout = useMutation({
    mutationFn: () => api.admin.logout(),
    // Navigation complète : aucune page d'administration ne reste dans le cache du routeur.
    onSuccess: () => goTo("/admin/login"),
  })
  return (
    <DropdownMenu>
      {logout.isError && (
        <p role="alert" className="text-xs text-destructive">
          Déconnexion impossible, réessayez.
        </p>
      )}
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full max-md:size-11"
            aria-label="Menu administrateur"
          />
        }
      >
        <Avatar className="size-8">
          <AvatarFallback>A</AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="text-muted-foreground">Administrateur</DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem className="max-md:min-h-11" render={<Link href="/" />}>
            <HugeiconsIcon icon={Home01Icon} strokeWidth={2} />
            Retour au site
          </DropdownMenuItem>
          <DropdownMenuItem
            className="max-md:min-h-11"
            disabled={logout.isPending}
            onClick={() => logout.mutate()}
          >
            <HugeiconsIcon icon={Logout01Icon} strokeWidth={2} />
            Se déconnecter
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
