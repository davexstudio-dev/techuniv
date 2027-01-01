import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { DesignSystemContent } from "@/components/organisms/design-system-content"
import { isDesignSystemEnabled } from "@/lib/design-system"

export const metadata: Metadata = {
  title: "Design system",
  robots: { index: false, follow: false },
}

export default function DesignSystemPage() {
  if (!isDesignSystemEnabled()) notFound()
  return <DesignSystemContent />
}
