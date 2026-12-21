import { useCallback, useRef, useState } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import WhyUs from './components/WhyUs.jsx'
import SplitAccordion from './components/SplitAccordion.jsx'
import Services from './components/Services.jsx'
import Experience from './components/Experience.jsx'
import Clients from './components/Clients.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import ServiceDialog, { DIALOGS } from './components/ServiceDialog.jsx'
import { useLanguage } from './i18n.jsx'
import { useReveal } from './hooks/useReveal.js'
import { useCounters } from './hooks/useCounters.js'
import { useScrollUi } from './hooks/useScrollUi.js'
import { useCardTilt } from './hooks/useCardTilt.js'

export default function App() {
  const { t } = useLanguage()
  const barRef = useRef(null)
  const [openDialog, setOpenDialog] = useState(null)
  const closeDialog = useCallback(() => setOpenDialog(null), [])

  const { shrunk, showTop, active } = useScrollUi(barRef)
  useReveal()
  useCounters()
  useCardTilt()

  return (
    <>
      <div id="bar" ref={barRef} />

      <Header shrunk={shrunk} active={active} />

      <main>
        <Hero />
        <About />
        <WhyUs />
        <SplitAccordion />
        <Services onOpen={setOpenDialog} />
        <Experience />
        <Clients />
        <Contact />
      </main>

      <Footer />

      <button
        id="top"
        className={showTop ? 'show' : undefined}
        aria-label={t('Back to top')}
        onClick={() => scrollTo({ top: 0, behavior: 'smooth' })}
      >
        ↑
      </button>

      {Object.keys(DIALOGS).map((id) => (
        <ServiceDialog key={id} id={id} open={openDialog === id} onClose={closeDialog} />
      ))}
    </>
  )
}
