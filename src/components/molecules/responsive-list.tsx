import type { ReactNode } from "react"

export type ResponsiveColumn<T> = { header: string; cell: (item: T) => ReactNode }

type ResponsiveListProps<T> = {
  /** Nom de la liste, annoncé aux lecteurs d'écran. */
  label: string
  items: readonly T[]
  getKey: (item: T) => string
  /** La première colonne identifie la ligne. */
  columns: readonly ResponsiveColumn<T>[]
  /** Actions d'une ligne, toujours visibles (jamais au survol). */
  actions?: (item: T) => ReactNode
  empty?: string
}

/** Cartes empilées sous `md`, tableau au-dessus. Le CSS n'en affiche qu'une à la fois. */
export function ResponsiveList<T>({
  label,
  items,
  getKey,
  columns,
  actions,
  empty = "Rien à afficher pour le moment.",
}: ResponsiveListProps<T>) {
  if (items.length === 0) return <p className="text-muted-foreground text-sm">{empty}</p>
  return (
    <div className="w-full">
      <ul aria-label={label} className="flex flex-col gap-3 md:hidden">
        {items.map((item) => (
          <li key={getKey(item)} className="bg-card flex flex-col gap-3 rounded-2xl border p-4">
            <dl className="flex flex-col gap-2 text-sm">
              {columns.map((column) => (
                <div key={column.header} className="flex flex-col gap-0.5">
                  <dt className="text-muted-foreground text-xs">{column.header}</dt>
                  <dd className="break-words">{column.cell(item)}</dd>
                </div>
              ))}
            </dl>
            {actions && <div className="flex flex-wrap gap-2">{actions(item)}</div>}
          </li>
        ))}
      </ul>
      <div className="bg-card hidden overflow-x-auto rounded-2xl border md:block">
        <table aria-label={label} className="w-full text-left text-sm">
          <thead>
            <tr className="border-b">
              {columns.map((column) => (
                <th key={column.header} scope="col" className="px-4 py-3 font-medium">
                  {column.header}
                </th>
              ))}
              {actions && (
                <th scope="col" className="px-4 py-3 font-medium">
                  Actions
                </th>
              )}
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={getKey(item)} className="border-b last:border-b-0">
                {columns.map((column) => (
                  <td key={column.header} className="px-4 py-3">
                    {column.cell(item)}
                  </td>
                ))}
                {actions && (
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-2">{actions(item)}</div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
