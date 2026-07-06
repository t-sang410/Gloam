import { gsap, reduced, coarse } from './motion'

export function initCursorGlow(): void {
  if (reduced || coarse) return

  const glow = document.getElementById('cursor-glow')
  if (!glow) return

  const xTo = gsap.quickTo(glow, 'x', { duration: 0.9, ease: 'power3.out' })
  const yTo = gsap.quickTo(glow, 'y', { duration: 0.9, ease: 'power3.out' })

  let shown = false
  window.addEventListener(
    'pointermove',
    (e) => {
      xTo(e.clientX)
      yTo(e.clientY)
      if (!shown) {
        shown = true
        gsap.set(glow, { x: e.clientX, y: e.clientY })
        gsap.to(glow, { opacity: 0.07, duration: 1.2, ease: 'sine.out' })
      }
    },
    { passive: true },
  )
}
