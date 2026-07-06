import { gsap, reduced, allowPin } from '../lib/motion'
import { evolutionArtExists } from '../assets'

export function initEvolution(): void {
  const scene = document.getElementById('evolution')
  if (!scene) return

  // placeholder mode: same image on all three layers, staged brightness
  // baked as static CSS filters (see scenes.css) — scrub animates opacity only
  if (!evolutionArtExists) scene.classList.add('evo--placeholder')

  const layers = gsap.utils.toArray<HTMLImageElement>('.evo__layer', scene)
  const labels = gsap.utils.toArray<HTMLElement>('.evo__labels li', scene)
  const pool = scene.querySelector('.glow-pool--evo')

  if (reduced || !allowPin) {
    // static/mobile: show the Radiant state, all labels lit
    layers.forEach((l, i) => (l.style.opacity = i === layers.length - 1 ? '1' : '0'))
    labels.forEach((l) => l.classList.add('is-active'))
    if (reduced) return
    gsap.from(scene.querySelector('.evo__pin'), {
      opacity: 0,
      y: 30,
      duration: 0.8,
      ease: 'power2.out',
      scrollTrigger: { trigger: scene, start: 'top 75%', toggleActions: 'play none none none' },
    })
    return
  }

  gsap.set(layers, { opacity: 0 })
  gsap.set(layers[0], { opacity: 1 })
  labels[0].classList.add('is-active')

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: scene.querySelector('.evo__pin'),
      start: 'top top',
      end: '+=200%',
      pin: true,
      scrub: 0.4,
      onUpdate: (self) => {
        const stage = Math.min(2, Math.floor(self.progress * 3))
        labels.forEach((l, i) => l.classList.toggle('is-active', i <= stage))
      },
    },
  })

  // Spark → Glow → Radiant: crossfade layers, glow pool widens
  tl.to(layers[1], { opacity: 1, duration: 1, ease: 'none' }, 0.5)
    .to(layers[0], { opacity: 0, duration: 1, ease: 'none' }, 0.5)
    .to(layers[2], { opacity: 1, duration: 1, ease: 'none' }, 1.7)
    .to(layers[1], { opacity: 0, duration: 1, ease: 'none' }, 1.7)
    .fromTo(pool, { scaleX: 0.55, opacity: 0.4 }, { scaleX: 1.15, opacity: 1, duration: 2.7, ease: 'none' }, 0)
    .from(scene.querySelector('.evo__copy'), { opacity: 0, y: 16, duration: 0.8, ease: 'none' }, 1.9)
    .to({}, { duration: 0.5 })
}
