import { create } from "zustand"

type DesignSystemState = {
  dark: boolean
  toggleDark: () => void
}

/** État local de la page de démonstration (thème d'aperçu). */
export const useDesignSystemStore = create<DesignSystemState>((set) => ({
  dark: false,
  toggleDark: () => set((s) => ({ dark: !s.dark })),
}))
