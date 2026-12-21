import { useEffect } from 'react'

// Groups of elements that fade in as they scroll into view, with a small stagger
// inside each group. Driven by class names so the CSS stays untouched.
const GROUPS = [
  ['.head>*'],
  ['#about .grid2>div:first-child>*:not(ul)'],
  ['.ticks li'],
  ['.facts', 'rv-r'],
  ['.cards .card'],
  ['.split .splitpic', 'rv-l'],
  ['.split details', 'rv-r'],
  ['.exp .title'],
  ['.tile'],
  ['.logos div', 'rv-z'],
  ['.cinfo', 'rv-l'],
  ['.cform', 'rv-r'],
  ['.cinfo .row']
]

export function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries, obs) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const el = entry.target
          el.classList.add('in')
          obs.unobserve(el)
          setTimeout(() => el.classList.remove('rv', 'in', 'rv-l', 'rv-r', 'rv-z'), 1500)
        }),
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    )

    GROUPS.forEach(([selector, type]) => {
      document.querySelectorAll(selector).forEach((el) => {
        const index = [...el.parentElement.children].indexOf(el)
        el.classList.add('rv')
        if (type) el.classList.add(type)
        el.style.setProperty('--dl', `${Math.min(index, 7) * 0.11}s`)
        observer.observe(el)
      })
    })

    return () => observer.disconnect()
  }, [])
}
