import { useEffect } from 'react'

// Counts up to the number in data-n the first time the element is scrolled into view.
export function useCounters() {
  useEffect(() => {
    const run = (el) => {
      const target = +el.dataset.n
      const suffix = el.hasAttribute('data-plus') ? '+' : ''
      const started = performance.now()
      const duration = 1600
      const step = (now) => {
        const progress = Math.min((now - started) / duration, 1)
        const eased = 1 - Math.pow(1 - progress, 3)
        el.textContent = Math.round(target * eased) + (progress === 1 ? suffix : '')
        if (progress < 1) requestAnimationFrame(step)
      }
      requestAnimationFrame(step)
    }

    const observer = new IntersectionObserver(
      (entries, obs) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          run(entry.target)
          obs.unobserve(entry.target)
        }),
      { threshold: 0.6 }
    )
    document.querySelectorAll('[data-n]').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}
