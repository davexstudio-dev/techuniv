import { z } from "zod"

import { base } from "./base"

const done = z.object({ ok: z.literal(true) })

export const adminContract = {
  login: base
    .route({ method: "POST", path: "/admin/login", summary: "Ouvrir une session" })
    .input(z.object({ email: z.string().min(1).max(200), password: z.string().min(1).max(200) }))
    .output(done),
  logout: base
    .route({ method: "POST", path: "/admin/logout", summary: "Fermer la session" })
    .output(done),
  session: base
    .route({ method: "GET", path: "/admin/session", summary: "Session en cours" })
    .output(z.object({ expiresAt: z.string() })),
}
