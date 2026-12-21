import { Fragment } from 'react'
import { useLanguage } from '../i18n.jsx'

const TICKS = [
  'Certified and experienced workforce',
  'Supervision by qualified professionals',
  'Strong focus on quality, safety and trust',
  'Ability to handle diverse and complex projects'
]

const COUNTERS = [
  [78, 'Finished Project'],
  [47, 'Happy Customers'],
  [27, 'Qualified Contractors']
]

const FACTS = [
  ['Legal name', 'Orjuwan Zaki Bin Ahmed Al Rebh General Contracting Est.'],
  ['Where we work', 'Around the Kingdom of Saudi Arabia'],
  ['Sectors served', 'Construction, oil and gas, industrial maintenance']
]

export default function About() {
  const { t } = useLanguage()

  return (
    <section id="about">
      <div className="container grid2">
        <div>
          <span className="sub about-head">{t('ABOUT ORJUWAN')}</span>
          <h2 className="title">{t("We're providing the best customer service")}</h2>
          <p style={{ marginBottom: 20 }}>
            {t(
              'At ORJUWAN, we provide skilled manpower, equipment rentals, and reliable contracting across Saudi Arabia—delivering safe, efficient, high-quality solutions tailored to each project.'
            )}
          </p>
          <ul className="ticks">
            {TICKS.map((tick) => (
              <li key={tick}>{t(tick)}</li>
            ))}
          </ul>
          <div className="counters">
            {COUNTERS.map(([number, label]) => (
              <div key={label}>
                <b data-n={number} data-plus="">
                  0
                </b>
                <span>{t(label)}</span>
              </div>
            ))}
          </div>
        </div>

        <dl className="facts">
          <h3>{t('Company at a glance')}</h3>
          {FACTS.map(([term, value]) => (
            <Fragment key={term}>
              <dt>{t(term)}</dt>
              <dd>{t(value)}</dd>
            </Fragment>
          ))}
        </dl>
      </div>
    </section>
  )
}
