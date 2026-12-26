// @vitest-environment node
import { call, implement } from "@orpc/server"
import { RPCHandler } from "@orpc/server/fetch"
import { ResponseHeadersPlugin } from "@orpc/server/plugins"
import { describe, expect, it } from "vitest"
import { z } from "zod"

import { type Context, createMemoryContext } from "@/server/context"
import { base, baseErrors } from "@/server/contract/base"
import { router } from "@/server/router"

describe("API oRPC", () => {
  it("health.check répond selon le contrat et utilise l'horloge injectée", async () => {
    const fixed = Date.parse("2026-12-26T12:34:56.000Z")
    const result = await call(router.health.check, undefined, {
      context: createMemoryContext({ now: () => fixed }),
    })
    expect(result).toEqual({ status: "ok", time: "2026-12-26T12:34:56.000Z" })
  })

  it("renvoie RATE_LIMITED avec le délai quand la politique par défaut est dépassée", async () => {
    let t = 0
    const ctx = createMemoryContext({ now: () => t })

    for (let i = 0; i < 30; i += 1) {
      await call(router.health.check, undefined, { context: ctx })
    }

    await expect(call(router.health.check, undefined, { context: ctx })).rejects.toMatchObject({
      code: "RATE_LIMITED",
      status: 429,
      data: { retryAfterSeconds: 60 },
    })

    t += 60_000
    const recovered = await call(router.health.check, undefined, { context: ctx })
    expect(recovered.status).toBe("ok")
  })

  it("expose NOT_FOUND (404) et retire INPUT_INVALID du contrat de base", () => {
    expect(baseErrors.NOT_FOUND).toMatchObject({ status: 404 })
    expect("INPUT_INVALID" in baseErrors).toBe(false)
  })

  it("renvoie BAD_REQUEST natif (400) avec les champs fautifs sur un échec de schéma", async () => {
    const probeContract = {
      echo: base.input(
        z.object({
          name: z.string().min(2),
          email: z.email(),
        }),
      ),
    }
    const probeOs = implement(probeContract).$context<Context>()
    const probeRouter = probeOs.router({
      echo: probeOs.echo.handler(({ input }) => input),
    })

    const handler = new RPCHandler(probeRouter, {
      plugins: [new ResponseHeadersPlugin()],
    })
    const request = new Request("http://localhost/rpc/echo", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ json: { name: "a", email: "pas-un-email" } }),
    })

    const { response } = await handler.handle(request, {
      prefix: "/rpc",
      context: createMemoryContext(),
    })

    expect(response?.status).toBe(400)
    const body = (await response?.json()) as {
      json?: { code?: string; data?: { issues?: Array<{ path?: string[] }> } }
    }
    expect(body.json?.code).toBe("BAD_REQUEST")
    const paths = body.json?.data?.issues?.map((issue) => issue.path?.join(".")) ?? []
    expect(paths).toContain("name")
    expect(paths).toContain("email")
  })

  it("enregistre ResponseHeadersPlugin et permet de poser un cookie depuis une opération", async () => {
    const cookieContract = {
      setSession: base.output(z.object({ ok: z.literal(true) })),
    }
    const cookieOs = implement(cookieContract).$context<Context>()
    const cookieRouter = cookieOs.router({
      setSession: cookieOs.setSession.handler(({ context }) => {
        context.resHeaders?.append("set-cookie", "techuniv_session=test; Path=/; HttpOnly")
        return { ok: true as const }
      }),
    })

    const handler = new RPCHandler(cookieRouter, {
      plugins: [new ResponseHeadersPlugin()],
    })
    const request = new Request("http://localhost/rpc/setSession", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ json: undefined }),
    })

    const { response } = await handler.handle(request, {
      prefix: "/rpc",
      context: createMemoryContext(),
    })

    expect(response?.status).toBe(200)
    expect(response?.headers.get("set-cookie")).toContain("techuniv_session=test")
  })
})
