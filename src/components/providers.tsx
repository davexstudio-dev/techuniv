"use client"

import { MotionConfig } from "motion/react"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { TooltipProvider } from "@/components/atoms/tooltip"
import { useState, type ReactNode } from "react"

export function Providers({ children }: { children: ReactNode }) {
  const [queryClient] = useState(
    () => new QueryClient({ defaultOptions: { queries: { staleTime: 30_000, retry: 1 } } }),
  )
  return (
    <QueryClientProvider client={queryClient}>
      {/* « user » respecte la préférence système prefers-reduced-motion */}
      <MotionConfig reducedMotion="user"><TooltipProvider>{children}</TooltipProvider></MotionConfig>
    </QueryClientProvider>
  )
}
