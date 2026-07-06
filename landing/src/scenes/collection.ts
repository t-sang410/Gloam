import { gsap, ScrollTrigger, reduced } from '../lib/motion'

export function initCollection(): void {
  if (reduced) return // CSS/IO fallback

  const scene = document.getElementById('collection')
  if (!scene) return

  const cards = gsap.utils.toArray<HTMLElement>('.card', scene)
  gsap.set(cards, { opacity: 0, y: 40 })

  ScrollTrigger.batch(cards, {
    start: 'top 88%',
    once: true,
    onEnter: (batch) =>
      gsap.to(batch, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power2.out',
        stagger: 0.08,
      }),
  })

  gsap.from(scene.querySelector('.scene__heading'), {
    opacity: 0,
    y: 30,
    duration: 0.9,
    ease: 'power2.out',
    scrollTrigger: { trigger: scene, start: 'top 75%', toggleActions: 'play none none none' },
  })
}
