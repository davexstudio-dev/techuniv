import { onError } from "@orpc/server"
import { RPCHandler } from "@orpc/server/fetch"
import { ResponseHeadersPlugin } from "@orpc/server/plugins"

import { clientKeyFrom, RATE_POLICIES } from "@/server/context"
import { getMemory } from "@/server/memory"
import { createRateLimiter } from "@/server/rate-limit"
import { router } from "@/server/router"
import { sessionConfigFromEnv } from "@/server/session"

const handler = new RPCHandler(router, {
  plugins: [new ResponseHeadersPlugin()],
  interceptors: [
    onError((error) => {
      console.error("[rpc]", error)
    }),
  ],
})

const rateLimiters = {
  defaut: createRateLimiter(RATE_POLICIES.defaut),
  soumission: createRateLimiter(RATE_POLICIES.soumission),
  connexion: createRateLimiter(RATE_POLICIES.connexion),
  "mail-destinataire": createRateLimiter(RATE_POLICIES["mail-destinataire"]),
}

async function handle(request: Request) {
  const { response } = await handler.handle(request, {
    prefix: "/rpc",
    context: {
      clientKey: clientKeyFrom(request.headers),
      rateLimiters,
      config: sessionConfigFromEnv(),
      now: Date.now,
      reqHeaders: request.headers,
      ...getMemory(),
    },
  })
  return response ?? new Response("Not found", { status: 404 })
}

export const GET = handle
export const POST = handle
export const PUT = handle
export const PATCH = handle
export const DELETE = handle
