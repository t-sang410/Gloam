import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

export const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
export const coarse = window.matchMedia('(pointer: coarse)').matches
export const mobile = window.matchMedia('(max-width: 767px)').matches

/** Pinned scrub scenes (3 and 5) are dropped on small screens and reduced motion. */
export const allowPin = !reduced && !mobile

export { gsap, ScrollTrigger }

export function initMotion(): void {
  gsap.registerPlugin(ScrollTrigger)

  if (reduced) {
    document.documentElement.classList.add('reduced')
    initReducedReveals()
    return
  }

  const lenis = new Lenis({ lerp: 0.11 })
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add((time) => lenis.raf(time * 1000))
  gsap.ticker.lagSmoothing(0)
}

/**
 * Reduced-motion path: no Lenis, no pins, no GSAP scene timelines. Elements
 * that scenes would otherwise animate get a plain CSS fade when they enter
 * the viewport; everything renders at its correct final state.
 */
function initReducedReveals(): void {
  const targets = document.querySelectorAll('.reveal, .beat, .card')
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          io.unobserve(entry.target)
        }
      }
    },
    { threshold: 0.2 },
  )
  targets.forEach((el) => io.observe(el))
}
