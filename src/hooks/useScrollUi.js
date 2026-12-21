import { useEffect, useRef, useState } from 'react'

// Progress bar, shrinking header, back-to-top button and the active menu link.
// The bar width is written straight to the DOM so scrolling does not re-render the page.
export function useScrollUi(barRef) {
  const [shrunk, setShrunk] = useState(false)
  const [showTop, setShowTop] = useState(false)
  const [active, setActive] = useState('home')
  const state = useRef({ shrunk: false, showTop: false, active: 'home' })

  useEffect(() => {
    const sections = [...document.querySelectorAll('main section[id]')]

    const onScroll = () => {
      const y = scrollY
      const scrollable = document.documentElement.scrollHeight - innerHeight
      if (barRef.current) {
        barRef.current.style.width = `${scrollable > 0 ? (y / scrollable) * 100 : 0}%`
      }

      const nextShrunk = y > 40
      const nextShowTop = y > 700
      let nextActive = sections.length ? sections[0].id : 'home'
      sections.forEach((section) => {
        if (section.offsetTop - 120 <= y) nextActive = section.id
      })

      if (nextShrunk !== state.current.shrunk) {
        state.current.shrunk = nextShrunk
        setShrunk(nextShrunk)
      }
      if (nextShowTop !== state.current.showTop) {
        state.current.showTop = nextShowTop
        setShowTop(nextShowTop)
      }
      if (nextActive !== state.current.active) {
        state.current.active = nextActive
        setActive(nextActive)
      }
    }

    addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => removeEventListener('scroll', onScroll)
  }, [barRef])

  return { shrunk, showTop, active }
}
