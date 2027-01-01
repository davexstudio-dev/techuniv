/**
 * Session d'administration : un cookie signé (HMAC-SHA256), sans état côté serveur.
 * Module unique, partagé par le middleware oRPC et par `src/proxy.ts`.
 * La déconnexion supprime le cookie du navigateur : un cookie volé reste valable jusqu'à son expiration.
 */
import { sign, unsign } from "@orpc/server/helpers"

export const SESSION_COOKIE = "techuniv_admin"
export const SESSION_TTL_SECONDS = 8 * 60 * 60

export type SessionConfig = {
  adminEmail?: string
  adminPassword?: string
  adminSessionSecret?: string
  /** Attribut `secure` du cookie : en production seulement (localhost est en HTTP). */
  secureCookies: boolean
}

export function sessionConfigFromEnv(
  env: Record<string, string | undefined> = process.env,
): SessionConfig {
  return {
    adminEmail: env.ADMIN_EMAIL,
    adminPassword: env.ADMIN_PASSWORD,
    adminSessionSecret: env.ADMIN_SESSION_SECRET,
    secureCookies: env.NODE_ENV === "production",
  }
}

/** Secret de signature exploitable : un secret court se retrouverait par essais à partir d'un cookie. */
function usableSecret(secret: string | undefined): secret is string {
  return !!secret && secret.length >= 32
}

export function cookieAttributes({ secureCookies }: SessionConfig) {
  return { httpOnly: true, sameSite: "strict", secure: secureCookies, path: "/" } as const
}

async function sha256(value: string) {
  return new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value)))
}

/** Compare deux empreintes de même longueur sans s'arrêter à la première différence. */
async function sameSecret(a: string, b: string) {
  const [left, right] = await Promise.all([sha256(a), sha256(b)])
  let diff = 0
  for (let i = 0; i < left.length; i++) diff |= (left[i] ?? 0) ^ (right[i] ?? 0)
  return diff === 0
}

/** Jeton de session si les identifiants sont justes et l'administration configurée, sinon `null`. */
export async function openSession(
  credentials: { email: string; password: string },
  config: SessionConfig,
  now: number,
) {
  const { adminEmail, adminPassword, adminSessionSecret } = config
  if (!adminEmail || !adminPassword || adminPassword === "change-me") return null
  if (!usableSecret(adminSessionSecret)) return null
  // Les deux comparaisons sont toujours faites : la durée ne dit pas lequel est faux.
  const [emailOk, passwordOk] = await Promise.all([
    sameSecret(credentials.email.trim().toLowerCase(), adminEmail.trim().toLowerCase()),
    sameSecret(credentials.password, adminPassword),
  ])
  if (!emailOk || !passwordOk) return null
  return sign(String(now + SESSION_TTL_SECONDS * 1000), adminSessionSecret)
}

/** Date d'expiration (ms) d'un jeton authentique et encore valable, sinon `null`. */
export async function readSession(token: string | undefined, config: SessionConfig, now: number) {
  if (!token || !usableSecret(config.adminSessionSecret)) return null
  const value = await unsign(token, config.adminSessionSecret)
  const expiresAt = Number(value)
  return value && Number.isFinite(expiresAt) && expiresAt > now ? expiresAt : null
}
