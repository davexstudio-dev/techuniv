import type { ResponseHeadersPluginContext } from "@orpc/server/plugins"

import { type Clock, systemClock } from "./clock"
import { readServerConfig, type ServerConfig } from "./config"
import {
  createMemoryMailPort,
  getMemoryMailPort,
  type MemoryMailPort,
  resetMemoryMailPort,
} from "./mail/memory"
import type { MailPort } from "./mail/types"
import { createRateLimiters, type RateLimiters } from "./rate-limit"
import { createMemoryStorage, getMemoryStorage, resetMemoryStorage } from "./storage/memory"
import type {
  ClientNeedStore,
  CommentStore,
  StoragePort,
  TrainingRequestStore,
} from "./storage/types"

export type Context = ResponseHeadersPluginContext & {
  /**
   * Identifiant du client pour la limitation de débit (adresse IP si connue).
   * Limite documentée : sans aucun en-tête d'adresse (dev/local), tous les clients
   * partagent le compartiment "anonymous", ce qui pourrait verrouiller la connexion.
   * Sur Vercel, `x-vercel-forwarded-for` est injecté par l'infrastructure.
   */
  clientKey: string
  reqHeaders?: Headers
  resHeaders?: Headers
  now: Clock
  config: ServerConfig
  rateLimiters: RateLimiters
  commentStore: CommentStore
  clientNeedStore: ClientNeedStore
  trainingRequestStore: TrainingRequestStore
  mail: MailPort
}

export type MemoryContext = Context & {
  mail: MemoryMailPort
}

/**
 * Extrait la clé client depuis les en-têtes HTTP :
 * 1. `x-vercel-forwarded-for` (fiable sur Vercel, non forgeable par le client)
 * 2. `x-real-ip`
 * 3. premier élément de `x-forwarded-for` (dernier recours, forgeable hors Vercel)
 * 4. `"anonymous"` si aucun en-tête n'est présent (voir limite documentée sur `Context.clientKey`).
 */
export function clientKeyFrom(headers: Headers): string {
  const vercelIp = headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim()
  if (vercelIp) return vercelIp

  const realIp = headers.get("x-real-ip")?.trim()
  if (realIp) return realIp

  const forwarded = headers.get("x-forwarded-for")?.split(",")[0]?.trim()
  if (forwarded) return forwarded

  return "anonymous"
}

export type CreateMemoryContextOptions = {
  clientKey?: string
  reqHeaders?: Headers
  resHeaders?: Headers
  now?: Clock
  config?: Partial<ServerConfig>
  storage?: StoragePort
  mail?: MemoryMailPort
  rateLimiters?: RateLimiters
  /** Partage les singletons mémoire `globalThis` au lieu d'instances isolées. */
  shared?: boolean
}

/** Construit un contexte complet en mémoire (tests et développement local). */
export function createMemoryContext(options: CreateMemoryContextOptions = {}): MemoryContext {
  const now = options.now ?? systemClock
  const storage =
    options.storage ?? (options.shared ? getMemoryStorage(now) : createMemoryStorage(now))
  const mail = options.mail ?? (options.shared ? getMemoryMailPort() : createMemoryMailPort())
  const rateLimiters = options.rateLimiters ?? createRateLimiters({ now, forceMemory: true })
  const reqHeaders = options.reqHeaders ?? new Headers()

  return {
    clientKey: options.clientKey ?? clientKeyFrom(reqHeaders),
    reqHeaders,
    resHeaders: options.resHeaders,
    now,
    config: {
      adminPassword: options.config?.adminPassword,
      adminSessionSecret: options.config?.adminSessionSecret,
      resendApiKey: options.config?.resendApiKey,
      emailFrom: options.config?.emailFrom,
    },
    rateLimiters,
    commentStore: storage.commentStore,
    clientNeedStore: storage.clientNeedStore,
    trainingRequestStore: storage.trainingRequestStore,
    mail,
  }
}

export type ServerContextDeps = {
  rateLimiters: RateLimiters
  storage?: StoragePort
  mail?: MailPort
  now?: Clock
  config?: ServerConfig
}

/** Construit le contexte de requête du gestionnaire HTTP `/rpc`. */
export function createServerContext(headers: Headers, deps: ServerContextDeps): Context {
  const now = deps.now ?? systemClock
  const storage = deps.storage ?? getMemoryStorage(now)
  const mail = deps.mail ?? getMemoryMailPort()
  const config = deps.config ?? readServerConfig()

  return {
    clientKey: clientKeyFrom(headers),
    reqHeaders: headers,
    now,
    config,
    rateLimiters: deps.rateLimiters,
    commentStore: storage.commentStore,
    clientNeedStore: storage.clientNeedStore,
    trainingRequestStore: storage.trainingRequestStore,
    mail,
  }
}

/** Vide les singletons mémoire (stockage et mail). Réservé aux tests. */
export function resetMemory(): void {
  resetMemoryStorage()
  resetMemoryMailPort()
}
