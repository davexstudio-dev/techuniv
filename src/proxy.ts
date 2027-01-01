import { type NextRequest, NextResponse } from "next/server"

import { SESSION_COOKIE, sessionConfigFromEnv } from "@/server/session"
import { adminRedirect } from "@/server/session/redirect"

/**
 * Redirige les pages d'administration sans session vers la connexion.
 * Confort de navigation : la protection des données est celle des opérations (middleware oRPC).
 */
export async function proxy(request: NextRequest) {
  const target = await adminRedirect(
    request.nextUrl.pathname,
    request.cookies.get(SESSION_COOKIE)?.value,
    sessionConfigFromEnv(),
    Date.now(),
  )
  return target ? NextResponse.redirect(new URL(target, request.url)) : NextResponse.next()
}

export const config = { matcher: ["/admin/:path*"] }
