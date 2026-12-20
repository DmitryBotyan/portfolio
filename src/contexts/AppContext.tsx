import { createContext, useContext } from 'react'
import type { Lang, Content } from '@/content'

interface AppContextValue {
  year: number
  lang: Lang
  t: Content
  theme: 'light' | 'dark'
  toggleLang: () => void
  toggleTheme: () => void
}

export const AppContext = createContext<AppContextValue | null>(null)

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside AppProvider')
  return ctx
}
