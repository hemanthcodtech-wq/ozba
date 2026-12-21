import { useLanguage } from '../i18n.jsx'

export default function Hero() {
  const { t } = useLanguage()

  return (
    <section className="hero" id="home">
      <div className="hexes" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <div className="container">
        <p className="hero-brand">ORJUWAN</p>
        <p className="hero-company">{t('ZAKI BIN AHMED AL REBH GENERAL CONTRACTING EST.')}</p>
        <h1 className="hero-headline">
          {t('YOUR TRUSTED')}{' '}
          <span>
            {t('MANPOWER SUPPLY')}
            <br />
            {t('PARTNER IN SAUDI ARABIA')}
          </span>
        </h1>
        <p className="hero-gold">{t('Quality Manpower. Professional Excellence. Trusted Results.')}</p>
        <p className="hero-description">
          {t(
            'Providing skilled and qualified manpower with a commitment to quality, safety, reliability, and customer satisfaction.'
          )}
        </p>
        <p className="hero-core">{t('Manpower Supply – Our Core Business')}</p>
        <div className="acts">
          <a className="btn" href="#services">
            {t('Our Services')}
          </a>
          <a className="btn line" href="#contact">
            {t('Contact Us')}
          </a>
        </div>
      </div>
    </section>
  )
}
