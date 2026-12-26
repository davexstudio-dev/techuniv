import type { MailMessage, MailPort } from "./types"

export type MemoryMailPortOptions = {
  failWith?: Error | null
}

export type MemoryMailPort = MailPort & {
  readonly sent: readonly MailMessage[]
  setFailure(error: Error | null): void
  reset(): void
}

/** Adaptateur de mail en mémoire, configurable pour simuler un échec d'envoi. */
export function createMemoryMailPort(options: MemoryMailPortOptions = {}): MemoryMailPort {
  const messages: MailMessage[] = []
  let failure: Error | null = options.failWith ?? null

  return {
    get sent() {
      return messages
    },
    async send(message) {
      if (failure) {
        throw failure
      }
      messages.push({ ...message })
    },
    setFailure(error) {
      failure = error
    },
    reset() {
      messages.length = 0
      failure = null
    },
  }
}

const MAIL_GLOBAL_KEY = Symbol.for("techuniv.memoryMail")

type GlobalWithMail = typeof globalThis & {
  [MAIL_GLOBAL_KEY]?: MemoryMailPort
}

/** Singleton mail mémoire attaché à globalThis (survit au HMR et partage entre RSC et /rpc). */
export function getMemoryMailPort(): MemoryMailPort {
  const g = globalThis as GlobalWithMail
  if (!g[MAIL_GLOBAL_KEY]) {
    g[MAIL_GLOBAL_KEY] = createMemoryMailPort()
  }
  return g[MAIL_GLOBAL_KEY]
}

/** Vide le singleton mail mémoire et efface tout échec simulé (réservé aux tests). */
export function resetMemoryMailPort(): void {
  const g = globalThis as GlobalWithMail
  g[MAIL_GLOBAL_KEY]?.reset()
}
