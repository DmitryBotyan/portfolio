import { useEffect, useState, useSyncExternalStore, type ReactNode } from 'react'
import { content, type Lang } from '@/content'
import { siteYear, subscribeToYear } from '@/lib/siteYear'
import { AppContext } from './AppContext'

export function AppProvider({ children }: { children: ReactNode }) {
  const year = useSyncExternalStore(subscribeToYear, siteYear, () =>
    typeof document === 'undefined' ? siteYear() : Number(document.getElementById('root')?.dataset.year)
  )
  const [lang, setLang] = useState<Lang>(() => {
    if (typeof window === 'undefined') return 'ru'
    return (localStorage.getItem('lang') as Lang) ?? 'ru'
  })

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window === 'undefined') return 'light'
    return (localStorage.getItem('theme') as 'light' | 'dark') ?? 'light'
  })

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'dark') {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
    localStorage.setItem('theme', theme)
  }, [theme])

  useEffect(() => {
    localStorage.setItem('lang', lang)
    document.documentElement.lang = lang
  }, [lang])

  const toggleLang = () => setLang((l) => (l === 'ru' ? 'en' : 'ru'))
  const toggleTheme = () => setTheme((t) => (t === 'light' ? 'dark' : 'light'))

  return (
    <AppContext.Provider value={{ year, lang, t: content[lang], theme, toggleLang, toggleTheme }}>
      {children}
    </AppContext.Provider>
  )
}
