import { gsap, reduced } from '../lib/motion'

export function initSendoff(): void {
  if (reduced) return // CSS/IO fallback

  const scene = document.getElementById('sendoff')
  if (!scene) return

  gsap.from(scene.querySelectorAll('.bigline, .signup, .whisper'), {
    opacity: 0,
    y: 26,
    duration: 1,
    stagger: 0.18,
    ease: 'power2.out',
    scrollTrigger: { trigger: scene, start: 'top 65%', toggleActions: 'play none none none' },
  })
}
