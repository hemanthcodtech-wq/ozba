import { useLanguage } from '../i18n.jsx'

const ManpowerIcon = () => (
  <svg viewBox="0 0 24 24">
    <circle cx="9" cy="8" r="3.5" />
    <path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6" />
  </svg>
)

const EquipmentIcon = () => (
  <svg viewBox="0 0 24 24">
    <path d="M4 21h16M7 21V7l10-4M7 7h10M17 3v9" />
    <circle cx="17" cy="16" r="1.6" />
  </svg>
)

const ContractingIcon = () => (
  <svg viewBox="0 0 24 24">
    <path d="M3 21h18M5 21V10l7-6 7 6v11M10 21v-6h4v6" />
  </svg>
)

export const SERVICES = [
  {
    id: 'd1',
    primary: true,
    icon: ManpowerIcon,
    title: 'Technical Manpower',
    text: 'We provide skilled and experienced professionals to meet diverse project requirements with quality and reliability.'
  },
  {
    id: 'd2',
    icon: EquipmentIcon,
    title: 'Equipment Rentals',
    text: 'We offer quality, well-maintained equipment and machinery to support your project needs.'
  },
  {
    id: 'd3',
    icon: ContractingIcon,
    title: 'Civil & Mechanical Contracting',
    text: 'We deliver reliable civil and mechanical contracting solutions with a focus on quality and efficiency.'
  }
]

export default function Services({ onOpen }) {
  const { t } = useLanguage()

  return (
    <section className="grey" id="services">
      <div className="container">
        <div className="head">
          <span className="sub section-label">{t('Our Services')}</span>
          <h2 className="title">{t('Services we offer')}</h2>
        </div>
        <div className="cards">
          {SERVICES.map(({ id, primary, icon: Icon, title, text }) => (
            <article key={id} className={primary ? 'card primary-service' : 'card'}>
              <div className="ico">
                <Icon />
              </div>
              <h3>{t(title)}</h3>
              <p>{t(text)}</p>
              <button type="button" onClick={() => onOpen(id)}>
                {t('Read More')}
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
