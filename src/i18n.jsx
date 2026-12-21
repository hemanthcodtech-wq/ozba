import { createContext, useCallback, useContext, useLayoutEffect, useRef, useState } from 'react'
import { translations } from './translations.js'

const LanguageContext = createContext(null)

export const useLanguage = () => useContext(LanguageContext)

const ENGLISH_TITLE = 'ORJUWAN CONTRACTING | Manpower, Equipment Rental & Contracting in Saudi Arabia'
const ENGLISH_DESCRIPTION =
  'Orjuwan Zaki Bin Ahmed Al Rebh General Contracting Est. Technical manpower, equipment rental, and civil and mechanical contracting around the Kingdom of Saudi Arabia.'

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('en')
  const anchor = useRef(null)
  const firstRun = useRef(true)

  const arabic = lang === 'ar'
  const t = useCallback(
    (english) => (lang === 'ar' && translations[english]) || english,
    [lang]
  )

  const toggle = useCallback(() => {
    // the switch changes the page height, and some mobile browsers (iOS Safari)
    // do not compensate for that, so remember where the visitor was looking
    const probe = document.elementFromPoint(innerWidth / 2, Math.min(innerHeight / 2, 300))
    const section = probe && probe.closest('section,footer,header')
    anchor.current =
      section && section.tagName !== 'HEADER'
        ? { el: section, top: section.getBoundingClientRect().top }
        : null
    setLang((current) => (current === 'en' ? 'ar' : 'en'))
  }, [])

  useLayoutEffect(() => {
    const root = document.documentElement
    root.lang = arabic ? 'ar' : 'en'
    root.dir = arabic ? 'rtl' : 'ltr'
    document.title = arabic ? translations[ENGLISH_TITLE] : ENGLISH_TITLE
    const meta = document.querySelector('meta[name="description"]')
    if (meta) meta.content = arabic ? translations[ENGLISH_DESCRIPTION] : ENGLISH_DESCRIPTION

    if (firstRun.current) {
      firstRun.current = false
      return
    }

    // never leave content waiting to be revealed: show everything that is still hidden
    document.querySelectorAll('.rv').forEach((el) => {
      el.classList.remove('rv', 'in', 'rv-l', 'rv-r', 'rv-z')
      el.style.removeProperty('--dl')
    })

    const previous = anchor.current
    if (previous) {
      anchor.current = null
      const top = previous.el.getBoundingClientRect().top
      root.style.scrollBehavior = 'auto'
      window.scrollTo(0, scrollY + (top - previous.top))
      root.style.removeProperty('scroll-behavior')
    }
  }, [arabic])

  return (
    <LanguageContext.Provider value={{ lang, arabic, t, toggle }}>
      {children}
    </LanguageContext.Provider>
  )
}
