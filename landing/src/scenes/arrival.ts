import { gsap, ScrollTrigger, reduced } from '../lib/motion'

export function initArrival(): void {
  if (reduced) return

  const scene = document.getElementById('arrival')
  if (!scene) return
  const hero = scene.querySelector('.arrival__hero')
  const bloom = scene.querySelector('.glow-bloom')
  const headline = scene.querySelector('.arrival__headline')
  const sub = scene.querySelector('.sub')
  const form = scene.querySelector('.signup')
  const whisper = scene.querySelector('.whisper')

  // entrance: creature breathes in, glow blooms, copy rises
  const enter = gsap.timeline({ defaults: { ease: 'power2.out' } })
  enter
    .from(hero, { scale: 0.94, opacity: 0, duration: 1.6, ease: 'sine.out' })
    .from(bloom, { scale: 0.7, opacity: 0, duration: 2, ease: 'sine.out' }, '<')
    .from(headline, { y: 26, opacity: 0, duration: 1 }, '-=1.1')
    .from(sub, { y: 20, opacity: 0, duration: 0.9 }, '-=0.6')
    .from([form, whisper], { y: 16, opacity: 0, duration: 0.8, stagger: 0.15 }, '-=0.5')

  // idle breathe loop — calm, ~5s, barely there
  gsap.to(hero, {
    scale: 1.015,
    duration: 2.6,
    ease: 'sine.inOut',
    yoyo: true,
    repeat: -1,
    delay: 1.8,
  })
  gsap.to(bloom, {
    opacity: 0.75,
    scale: 1.05,
    duration: 2.6,
    ease: 'sine.inOut',
    yoyo: true,
    repeat: -1,
    delay: 1.8,
  })

  // the "hello": one brighter pulse the first time the visitor interacts
  let greeted = false
  function hello(): void {
    if (greeted) return
    greeted = true
    gsap.fromTo(
      bloom,
      { opacity: 1, scale: 1.02 },
      { opacity: 0.6, scale: 1.12, duration: 1.4, ease: 'sine.out' },
    )
    window.removeEventListener('scroll', hello)
    window.removeEventListener('pointerdown', hello)
  }
  window.addEventListener('scroll', hello, { passive: true, once: true })
  window.addEventListener('pointerdown', hello, { passive: true, once: true })

  // scrolling away: hero dims and copy drifts up as scene 2 arrives
  gsap.to(scene.querySelector('.arrival__stage'), {
    opacity: 0.25,
    y: -60,
    ease: 'none',
    scrollTrigger: {
      trigger: scene,
      start: 'bottom 90%',
      end: 'bottom 30%',
      scrub: true,
    },
  })

  // scroll hint fades once scrolling starts
  gsap.to(scene.querySelector('.scroll-hint'), {
    opacity: 0,
    ease: 'none',
    scrollTrigger: { trigger: scene, start: '2% top', end: '10% top', scrub: true },
  })

  ScrollTrigger.refresh()
}
