import { useLanguage } from '../i18n.jsx'

const TILES = [
  {
    image: `${import.meta.env.BASE_URL}images/manpower.jpg`,
    alt: 'Site professional with tablet',
    title: 'Technical Manpower',
    text: 'Our core service: certified engineers, inspectors, supervisors, skilled tradespeople and operators for industrial and construction projects.'
  },
  {
    image: `${import.meta.env.BASE_URL}images/maintenance.jpg`,
    alt: 'Project team reviewing plans',
    title: 'Contracting Services',
    text: 'Civil, structural, piping and mechanical works supported by experienced project supervision.'
  },
  {
    image: `${import.meta.env.BASE_URL}images/equipment.jpg`,
    alt: 'Worker using power equipment',
    title: 'Modern Equipment',
    text: 'Reliable heavy equipment and crane rentals maintained to industry standards.'
  }
]

export default function Experience() {
  const { t } = useLanguage()

  return (
    <section className="exp">
      <div className="container">
        <h2 className="title">{t('Our Experience & Skill')}</h2>
        <div className="tiles">
          {TILES.map(({ image, alt, title, text }) => (
            <div className="tile" key={title}>
              <div
                className="ph"
                style={{ backgroundImage: `url(${image})` }}
                role="img"
                aria-label={t(alt)}
              />
              <h3>{t(title)}</h3>
              <p>{t(text)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
