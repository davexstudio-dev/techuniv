import { SidebarInset, SidebarProvider } from "@/components/atoms/sidebar"
import { AdminHeader } from "@/components/organisms/admin-header"
import { AdminSidebar } from "@/components/organisms/admin-sidebar"

/** Gabarit de l'administration : barre latérale, en-tête et zone de contenu. */
export function AdminTemplate({ children }: { children: React.ReactNode }) {
  return (
    <div className="overflow-hidden">
      <SidebarProvider className="relative h-svh">
        <AdminSidebar />
        <SidebarInset className="md:peer-data-[variant=inset]:ml-0">
          <AdminHeader />
          <div className="flex flex-1 flex-col gap-4 overflow-y-auto p-4 md:p-6">{children}</div>
        </SidebarInset>
      </SidebarProvider>
    </div>
  )
}
