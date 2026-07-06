import { gsap, reduced, allowPin } from '../lib/motion'

export function initHowItWorks(): void {
  const scene = document.getElementById('how')
  if (!scene) return

  const beats = gsap.utils.toArray<HTMLElement>('.beat', scene)
  const visuals = gsap.utils.toArray<HTMLElement>('.beat-visual', scene)

  if (reduced) return // CSS/IO fallback handles the fade-in

  if (!allowPin) {
    // mobile: no pin — beats stack vertically and fade in as they arrive
    beats.forEach((beat) => {
      gsap.from(beat, {
        opacity: 0,
        y: 30,
        duration: 0.7,
        ease: 'power2.out',
        scrollTrigger: { trigger: beat, start: 'top 85%', toggleActions: 'play none none reverse' },
      })
    })
    // keep only the first visual on mobile (stage is small)
    visuals.slice(1).forEach((v) => (v.style.display = 'none'))
    visuals[0].style.opacity = '1'
    return
  }

  // desktop: pin the stage; each beat owns a third of the scrub
  gsap.set(beats, { opacity: 0.25, y: 0 })
  gsap.set(beats[0], { opacity: 1 })
  gsap.set(visuals, { opacity: 0 })
  gsap.set(visuals[0], { opacity: 1 })

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: scene.querySelector('.how__pin'),
      start: 'top top',
      end: '+=200%',
      pin: true,
      scrub: 0.4,
    },
  })

  for (let i = 1; i < beats.length; i++) {
    tl.to(beats[i - 1], { opacity: 0.25, duration: 0.4, ease: 'none' }, i)
      .to(visuals[i - 1], { opacity: 0, y: -14, duration: 0.4, ease: 'none' }, i)
      .to(beats[i], { opacity: 1, duration: 0.4, ease: 'none' }, i + 0.15)
      .fromTo(visuals[i], { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.4, ease: 'none' }, i + 0.15)
  }
  // padding beat so the last state holds briefly before unpinning
  tl.to({}, { duration: 0.6 })
}
