export type ServerConfig = {
  adminPassword: string | undefined
  adminSessionSecret: string | undefined
  resendApiKey: string | undefined
  emailFrom: string | undefined
}

export function readServerConfig(
  env: Record<string, string | undefined> = process.env,
): ServerConfig {
  return {
    adminPassword: env.ADMIN_PASSWORD,
    adminSessionSecret: env.ADMIN_SESSION_SECRET,
    resendApiKey: env.RESEND_API_KEY,
    emailFrom: env.EMAIL_FROM,
  }
}
