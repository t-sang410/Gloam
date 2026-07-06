import { gsap, reduced } from '../lib/motion'

export function initProblem(): void {
  const scene = document.getElementById('problem')
  if (!scene) return

  if (reduced) {
    // static: vignette at half strength, text visible
    const vignette = scene.querySelector<HTMLElement>('.problem__vignette')
    const scrim = scene.querySelector<HTMLElement>('.problem__scrim')
    if (vignette) vignette.style.opacity = '0.5'
    if (scrim) scrim.style.opacity = '0.4'
    return
  }

  // the room darkens; a cold phone-glow creeps in from below
  gsap
    .timeline({
      scrollTrigger: {
        trigger: scene,
        start: 'top 80%',
        end: 'center center',
        scrub: true,
      },
    })
    .to(scene.querySelector('.problem__scrim'), { opacity: 0.75, ease: 'none' }, 0)
    .to(scene.querySelector('.problem__vignette'), { opacity: 1, ease: 'none' }, 0)
    .from(scene.querySelector('.bigline'), { opacity: 0, y: 30, ease: 'none' }, 0.2)
    .from(scene.querySelector('.sub'), { opacity: 0, y: 20, ease: 'none' }, 0.45)

  // warmth returns as you leave the scene
  gsap.to(scene.querySelector('.problem__vignette'), {
    opacity: 0,
    ease: 'none',
    scrollTrigger: {
      trigger: scene,
      start: 'bottom 70%',
      end: 'bottom 20%',
      scrub: true,
    },
  })
}
