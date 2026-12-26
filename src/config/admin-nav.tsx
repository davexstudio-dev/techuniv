import { DashboardSquare01Icon, Home01Icon, PaintBoardIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import type { ReactNode } from "react"

export type SidebarNavItem = {
  title: string
  path?: string
  icon?: ReactNode
  subItems?: SidebarNavItem[]
}

export type SidebarNavGroup = {
  label?: string
  items: SidebarNavItem[]
}

/** Navigation principale de l'administration. Les sections du blog, des réalisations, etc. s'ajoutent ici. */
export const navGroups: SidebarNavGroup[] = [
  {
    items: [
      {
        title: "Vue d'ensemble",
        path: "/admin",
        icon: <HugeiconsIcon icon={DashboardSquare01Icon} strokeWidth={2} />,
      },
    ],
  },
]

export const footerNavLinks: SidebarNavItem[] = [
  { title: "Site public", path: "/", icon: <HugeiconsIcon icon={Home01Icon} strokeWidth={2} /> },
  {
    title: "Design system",
    path: "/design-system",
    icon: <HugeiconsIcon icon={PaintBoardIcon} strokeWidth={2} />,
  },
]

export const navLinks: SidebarNavItem[] = [
  ...navGroups.flatMap((group) =>
    group.items.flatMap((item) => (item.subItems?.length ? [item, ...item.subItems] : [item])),
  ),
  ...footerNavLinks,
]
