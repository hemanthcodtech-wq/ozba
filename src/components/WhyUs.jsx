import { useLanguage } from '../i18n.jsx'

export default function WhyUs() {
  const { t } = useLanguage()

  return (
    <section className="why-section">
      <div className="container">
        <div className="why-grid">
          <div>
            <span className="sub why-label">{t('Why Choose Us')}</span>
            <h2 className="title">
              {t('Because Quality and')}
              <br />
              {t('Trust Matter.')}
            </h2>
          </div>
          <p>
            {t(
              'We are a leading Construction & Project Support Division, actively engaged in workforce solutions for maintenance, construction, and industrial projects. Our team consists of skilled professionals dedicated to ensuring efficiency, safety, and quality in every project we undertake.'
            )}
          </p>
        </div>
      </div>
    </section>
  )
}
