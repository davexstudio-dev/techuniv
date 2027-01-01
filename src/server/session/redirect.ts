import { readSession, type SessionConfig } from "."

export const LOGIN_PATH = "/admin/login"

/** Chemin vers lequel rediriger une page d'administration, ou `null` pour la servir. */
export async function adminRedirect(
  pathname: string,
  token: string | undefined,
  config: SessionConfig,
  now: number,
) {
  if (pathname === LOGIN_PATH) return null
  return (await readSession(token, config, now)) === null ? LOGIN_PATH : null
}
