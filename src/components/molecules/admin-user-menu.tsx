"use client"

import Link from "next/link"
import { Avatar, AvatarFallback } from "@/components/atoms/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/atoms/dropdown-menu"
import { HugeiconsIcon } from "@hugeicons/react"
import { Home01Icon } from "@hugeicons/core-free-icons"

/** Menu de l'utilisateur de l'administration. La connexion et la déconnexion arrivent avec l'authentification. */
export function AdminUserMenu() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Avatar className="size-8" aria-label="Menu administrateur" />}>
        <AvatarFallback>A</AvatarFallback>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="text-muted-foreground">Administrateur</DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem render={<Link href="/" />}>
            <HugeiconsIcon icon={Home01Icon} strokeWidth={2} />
            Retour au site
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
