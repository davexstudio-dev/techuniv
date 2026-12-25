import { onError } from "@orpc/server"
import { RPCHandler } from "@orpc/server/fetch"

import { clientKeyFrom } from "@/server/context"
import { createRateLimiter } from "@/server/rate-limit"
import { router } from "@/server/router"

const handler = new RPCHandler(router, {
  interceptors: [
    onError((error) => {
      console.error("[rpc]", error)
    }),
  ],
})

const rateLimiter = createRateLimiter({ max: 30, windowSeconds: 60 })

async function handle(request: Request) {
  const { response } = await handler.handle(request, {
    prefix: "/rpc",
    context: { clientKey: clientKeyFrom(request.headers), rateLimiter },
  })
  return response ?? new Response("Not found", { status: 404 })
}

export const GET = handle
export const POST = handle
export const PUT = handle
export const PATCH = handle
export const DELETE = handle
