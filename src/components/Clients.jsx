import { useLanguage } from '../i18n.jsx'

const LOGOS = [
  ['kanooz.png', 'Kanooz Contracting Co'],
  ['gulf-asia.png', 'Gulf Asia'],
  ['gulf-asia-contracting.png', 'Gulf Asia Contracting W.L.L.'],
  ['khonaini.png', 'Khonaini International Co. Ltd'],
  ['anabeeb.png', 'Anabeeb'],
  ['nsh.png', 'NSH'],
  ['sisco.png', 'SISCO'],
  ['nbc-aramco.png', 'National Basics Company and Aramco']
]

export default function Clients() {
  const { t } = useLanguage()

  return (
    <section id="clients">
      <div className="container">
        <div className="head">
          <span className="sub section-label">{t('Trusted By')}</span>
          <h2 className="title">{t('Our Clients')}</h2>
        </div>
        <div className="marq">
          <div className="logos">
            {LOGOS.map(([file, alt]) => (
              <div key={file}>
                <img src={`${import.meta.env.BASE_URL}images/clients/${file}`} alt={alt} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
