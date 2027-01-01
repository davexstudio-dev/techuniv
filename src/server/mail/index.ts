import type { RateLimiter } from "../rate-limit"

export type Mail = { to: string; subject: string; html: string; text: string }

/** Port de mail. `send` rejette en cas d'échec d'envoi. */
export interface Mailer {
  send(mail: Mail): Promise<void>
}

export type MemoryMailer = Mailer & {
  /** Messages « envoyés ». */
  sent: Mail[]
  /** Simule une panne d'envoi. */
  failing: boolean
}

export function createMemoryMailer(): MemoryMailer {
  const mailer: MemoryMailer = {
    sent: [],
    failing: false,
    async send(mail) {
      if (mailer.failing) throw new Error("Échec d'envoi simulé")
      mailer.sent.push({ ...mail })
    },
  }
  return mailer
}

/**
 * Plafond par destinataire (politique `mail-destinataire`). À `false`, la demande est tout de même
 * enregistrée, le mail n'est pas envoyé et son état vaut « non envoyé (plafond) » (`capped`).
 */
export async function canMailRecipient(limiter: RateLimiter, email: string) {
  const { success } = await limiter.limit(`mail-destinataire:${email.trim().toLowerCase()}`)
  return success
}
