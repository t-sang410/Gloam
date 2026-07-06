import { gsap, reduced, coarse } from './motion'

/** Mousemove depth parallax for elements tagged `data-depth` (0–1). */
export function initParallax(): void {
  if (reduced || coarse) return

  const layers = Array.from(document.querySelectorAll<HTMLElement>('[data-depth]')).map((el) => ({
    depth: parseFloat(el.dataset.depth || '0'),
    xTo: gsap.quickTo(el, 'x', { duration: 1.4, ease: 'power3.out' }),
    yTo: gsap.quickTo(el, 'y', { duration: 1.4, ease: 'power3.out' }),
  }))
  if (!layers.length) return

  window.addEventListener(
    'pointermove',
    (e) => {
      const nx = e.clientX / window.innerWidth - 0.5
      const ny = e.clientY / window.innerHeight - 0.5
      for (const layer of layers) {
        layer.xTo(nx * layer.depth * 16)
        layer.yTo(ny * layer.depth * 16)
      }
    },
    { passive: true },
  )
}
