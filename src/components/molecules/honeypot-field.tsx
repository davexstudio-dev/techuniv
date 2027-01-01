export const HONEYPOT_NAME = "contact_fax_confirm"

/**
 * Champ-piège pour les robots : hors écran, hors tabulation et masqué aux lecteurs d'écran.
 * S'il arrive rempli, le serveur répond « succès » sans rien enregistrer.
 */
export function HoneypotField() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label htmlFor={HONEYPOT_NAME}>Ne pas remplir ce champ</label>
      <input id={HONEYPOT_NAME} name={HONEYPOT_NAME} type="text" tabIndex={-1} autoComplete="off" />
    </div>
  )
}
