import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface SettingsStore {
  locale: string
  theme: 'light' | 'dark'
  ramadanMode: boolean
  setLocale: (locale: string) => void
  setTheme: (theme: 'light' | 'dark') => void
  setRamadanMode: (enabled: boolean) => void
}

export const useSettingsStore = create<SettingsStore>()(
  persist(
    (set) => ({
      locale: 'fr',
      theme: 'light',
      ramadanMode: false,

      setLocale: (locale) => set({ locale }),
      setTheme: (theme) => set({ theme }),
      setRamadanMode: (ramadanMode) => set({ ramadanMode }),
    }),
    {
      name: 'settings-storage',
    }
  )
)
