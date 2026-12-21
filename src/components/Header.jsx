import { useState } from 'react'
import { useLanguage } from '../i18n.jsx'

const LINKS = [
  ['#home', 'Home'],
  ['#about', 'About'],
  ['#services', 'Services'],
  ['#clients', 'Clients'],
  ['#contact', 'Contact Us']
]

export default function Header({ shrunk, active }) {
  const { arabic, t, toggle } = useLanguage()
  const [open, setOpen] = useState(false)

  return (
    <header className={shrunk ? 'sm' : undefined}>
      <div className="container nav">
        <a className="brand" href="#home" aria-label={t('Orjuwan Contracting')}>
          <img src={`${import.meta.env.BASE_URL}images/logo-mark.svg`} alt="" />
          <span>
            <b>ORJUWAN</b>
            <small>{t('ZAKI BIN AHMED AL REBH GENERAL CONTRACTING EST.')}</small>
          </span>
        </a>

        <nav
          className={open ? 'menu open' : 'menu'}
          id="menu"
          aria-label={t('Main')}
          onClick={(e) => {
            if (e.target.tagName === 'A') setOpen(false)
          }}
        >
          {LINKS.map(([href, label]) => (
            <a
              key={href}
              href={href}
              className={`#${active}` === href ? 'active' : undefined}
            >
              {t(label)}
            </a>
          ))}
        </nav>

        <button
          className="language"
          id="language"
          type="button"
          onClick={toggle}
          aria-label={arabic ? 'التبديل إلى الإنجليزية' : 'Switch to Arabic'}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <path d="M3 12h18M12 3a15 15 0 0 0 0 18M12 3a15 15 0 0 1 0 18" />
          </svg>
          <span className="language-label" dir="auto">
            {arabic ? 'English' : 'العربية'}
          </span>
        </button>

        <a className="call" href="tel:+966590767595">
          <span className="ic">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#082146">
              <path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25c1.1.37 2.3.57 3.6.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.3.2 2.5.57 3.6a1 1 0 0 1-.25 1z" />
            </svg>
          </span>
          <span>
            <small>{t('Call Us Now!')}</small>
            <b>+966 59 076 7595</b>
          </span>
        </a>

        <button
          className="burger"
          id="burger"
          aria-label={t('Menu')}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          ☰
        </button>
      </div>
    </header>
  )
}
