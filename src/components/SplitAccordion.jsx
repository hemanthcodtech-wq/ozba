import { useState } from 'react'
import { useLanguage } from '../i18n.jsx'

const PANELS = [
  {
    title: 'What We Do',
    items: [
      'Technical and specialized manpower supply',
      'Heavy equipment and crane rentals',
      'Civil and mechanical works',
      'Construction and maintenance support'
    ]
  },
  {
    title: 'Our Strengths',
    items: [
      'Highly skilled and certified workforce',
      'Supervision by qualified professionals',
      'Strong focus on quality, reliability and trust',
      'Ability to handle diverse and complex projects'
    ]
  },
  {
    title: 'Our Mission',
    text: "To support Saudi Arabia's construction and industrial sectors with qualified people and dependable equipment, improving efficiency, safety and quality in every project we serve."
  },
  {
    title: 'Work With Us',
    text: 'We would be honored to collaborate with you on your upcoming projects and contribute to your success. At Orjuwan Contracting, we believe in building long-term partnerships through trust, quality and performance.'
  }
]

export default function SplitAccordion() {
  const { t } = useLanguage()
  // one panel open at a time
  const [openIndex, setOpenIndex] = useState(-1)

  return (
    <section>
      <div className="container split">
        <div
          className="splitpic"
          role="img"
          aria-label={t('Engineer walking through an industrial plant at sunset')}
        />
        <div>
          {PANELS.map((panel, index) => (
            <details
              key={panel.title}
              open={openIndex === index}
              onToggle={(e) => {
                if (e.currentTarget.open) setOpenIndex(index)
                else if (openIndex === index) setOpenIndex(-1)
              }}
            >
              <summary>{t(panel.title)}</summary>
              <div className="in">
                {panel.items ? (
                  <ul>
                    {panel.items.map((item) => (
                      <li key={item}>{t(item)}</li>
                    ))}
                  </ul>
                ) : (
                  <p>{t(panel.text)}</p>
                )}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
