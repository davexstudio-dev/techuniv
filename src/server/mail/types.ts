export type MailMessage = {
  to: string
  subject: string
  html: string
  text: string
}

/** Port d'envoi d'e-mails (mémoire par défaut, Resend en production). */
export interface MailPort {
  send(message: MailMessage): Promise<void>
}
