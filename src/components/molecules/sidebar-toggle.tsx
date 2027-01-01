import { Kbd, KbdGroup } from "@/components/atoms/kbd"
import { SidebarTrigger } from "@/components/atoms/sidebar"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/atoms/tooltip"

export function SidebarToggle() {
  return (
    <Tooltip>
      <TooltipTrigger delay={1000} render={<SidebarTrigger className="max-md:size-11" />} />
      <TooltipContent className="px-2 py-1" side="right">
        Afficher ou masquer le menu{" "}
        <KbdGroup>
          <Kbd>⌘</Kbd>
          <Kbd>b</Kbd>
        </KbdGroup>
      </TooltipContent>
    </Tooltip>
  )
}
