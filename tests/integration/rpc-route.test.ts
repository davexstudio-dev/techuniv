// @vitest-environment node
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest"

let POST: (request: Request) => Promise<Response>

beforeAll(async () => {
  vi.stubEnv("ADMIN_EMAIL", "admin@example.com")
  vi.stubEnv("ADMIN_PASSWORD", "un-mot-de-passe-de-test")
  vi.stubEnv("ADMIN_SESSION_SECRET", "s".repeat(32))
  vi.stubEnv("KV_REST_API_URL", undefined)
  vi.stubEnv("UPSTASH_REDIS_REST_URL", undefined)
  ;({ POST } = await import("@/app/rpc/[[...rest]]/route"))
})
afterAll(() => vi.unstubAllEnvs())

const login = (headers: Record<string, string>, password: string) =>
  POST(
    new Request("http://localhost/rpc/admin/login", {
      method: "POST",
      headers: { "content-type": "application/json", ...headers },
      body: JSON.stringify({ json: { email: "admin@example.com", password } }),
    }),
  )

describe("gestionnaire HTTP /rpc", () => {
  it("pose le cookie de session dans la réponse", async () => {
    const response = await login({ "x-real-ip": "10.0.0.1" }, "un-mot-de-passe-de-test")
    expect(response.status).toBe(200)
    expect(response.headers.get("set-cookie")).toMatch(/^techuniv_admin=.+HttpOnly/)
  })

  it("un x-forwarded-for forgé ne contourne pas la limite de connexion", async () => {
    const statuses: number[] = []
    for (let i = 0; i < 6; i++) {
      const response = await login(
        { "x-vercel-forwarded-for": "1.2.3.4", "x-forwarded-for": `6.6.6.${i}` },
        "faux",
      )
      statuses.push(response.status)
    }
    expect(statuses).toEqual([401, 401, 401, 401, 401, 429])
  })
})
