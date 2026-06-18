import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export function useScrollAnimations() {
  const { pathname } = useLocation()

  useEffect(() => {
    let observer

    const timer = setTimeout(() => {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add('in-view')
              observer.unobserve(entry.target)
            }
          })
        },
        { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
      )

      // Target all sections except dark-hero ones (those animate via CSS)
      document.querySelectorAll('section:not([data-dark-hero]):not(.in-view)').forEach(el => {
        el.classList.add('anim-section')
        observer.observe(el)
      })
    }, 60)

    return () => {
      clearTimeout(timer)
      if (observer) observer.disconnect()
    }
  }, [pathname])
}
