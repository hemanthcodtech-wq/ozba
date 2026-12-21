import { useLanguage } from '../i18n.jsx'

const QUICK_LINKS = [
  ['#about', 'About Us'],
  ['#services', 'Services'],
  ['#clients', 'Clients'],
  ['#contact', 'Contact']
]

const SERVICE_LINKS = ['Technical Manpower', 'Equipment Rentals', 'Civil & Mechanical Contracting']

export default function Footer() {
  const { t } = useLanguage()

  return (
    <footer>
      <div className="container fgrid">
        <div>
          <a className="brand" href="#home">
            <img src={`${import.meta.env.BASE_URL}images/logo-mark.svg`} alt="" />
            <span>
              <b>ORJUWAN</b>
              <small>{t('GENERAL CONTRACTING EST.')}</small>
            </span>
          </a>
          <p>
            {t(
              'Technical manpower is our core service, supported by equipment rental and contracting around the Kingdom of Saudi Arabia.'
            )}
          </p>
        </div>

        <div>
          <h5>{t('Quick Links')}</h5>
          <ul>
            {QUICK_LINKS.map(([href, label]) => (
              <li key={label}>
                <a href={href}>{t(label)}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h5>{t('Our Services')}</h5>
          <ul>
            {SERVICE_LINKS.map((label) => (
              <li key={label}>
                <a href="#services">{t(label)}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h5>{t('Office Details')}</h5>
          <ul>
            <li>{t('EDJC8593, 1st Floor, 8593 Al Khazzan St, Dammam 32242–3513, Saudi Arabia')}</li>
            <li>
              <a href="tel:+966590767595">+966 59 076 7595</a>
            </li>
            <li>
              <a href="mailto:info@orjuwanz.com">info@orjuwanz.com</a>
            </li>
            <li>
              {t('Direct:')} <a href="mailto:thiru@orjuwanz.com">thiru@orjuwanz.com</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="copy">
        {t('© 2026 Orjuwan Zaki Bin Ahmed Al Rebh General Contracting Est. All rights reserved.')}
      </div>
    </footer>
  )
}
