"use client"

import { usePathname } from "next/navigation"
import { Separator } from "@/components/atoms/separator"
import { AdminUserMenu } from "@/components/molecules/admin-user-menu"
import { AppBreadcrumbs } from "@/components/molecules/app-breadcrumbs"
import { SidebarToggle } from "@/components/molecules/sidebar-toggle"
import { navLinks } from "@/config/admin-nav"

export function AdminHeader() {
  const pathname = usePathname()
  const activeItem = navLinks.find((item) => item.path === pathname)
  return (
    <header className="sticky top-0 z-50 flex h-14 shrink-0 items-center justify-between gap-2 border-b bg-background px-4 md:px-6">
      <div className="flex items-center gap-3">
        <SidebarToggle />
        <Separator
          className="mr-2 h-4 data-[orientation=vertical]:self-center"
          orientation="vertical"
        />
        <AppBreadcrumbs page={activeItem} />
      </div>
      <AdminUserMenu />
    </header>
  )
}
