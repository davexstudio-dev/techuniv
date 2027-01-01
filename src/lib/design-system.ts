/**
 * La page `/design-system` sert à la relecture : ouverte en local et sur les previews Vercel,
 * absente de la production. `VERCEL_ENV` est lu au build (les pages sont prérendues).
 */
export function isDesignSystemEnabled(env: string | undefined = process.env.VERCEL_ENV) {
  return env !== "production"
}
