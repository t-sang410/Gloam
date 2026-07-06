import { gsap, reduced, coarse, mobile } from './motion'

interface Firefly {
  x: number
  y: number
  vx: number
  vy: number
  r: number
  phase: number
  speed: number
}

const MAX_SPEED = 0.45 // px per frame at 60fps — wander, never dart

export function initFireflies(): void {
  if (reduced) return

  const canvas = document.getElementById('fireflies') as HTMLCanvasElement | null
  if (!canvas) return
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
  const count = mobile ? 16 : 30

  let width = 0
  let height = 0

  function resize(): void {
    width = window.innerWidth
    height = window.innerHeight
    canvas!.width = width * dpr
    canvas!.height = height * dpr
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)
  }
  resize()
  window.addEventListener('resize', resize, { passive: true })

  // one pre-rendered glow sprite; drawImage per particle, never per-frame gradients
  const sprite = document.createElement('canvas')
  sprite.width = sprite.height = 64
  const sctx = sprite.getContext('2d')!
  const grad = sctx.createRadialGradient(32, 32, 0, 32, 32, 32)
  grad.addColorStop(0, 'rgba(255, 228, 184, 0.9)')
  grad.addColorStop(0.3, 'rgba(255, 201, 122, 0.45)')
  grad.addColorStop(0.7, 'rgba(245, 166, 35, 0.12)')
  grad.addColorStop(1, 'rgba(245, 166, 35, 0)')
  sctx.fillStyle = grad
  sctx.fillRect(0, 0, 64, 64)

  const flies: Firefly[] = Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.3,
    vy: (Math.random() - 0.5) * 0.3,
    r: 1.5 + Math.random() * 3.5,
    phase: Math.random() * Math.PI * 2,
    speed: 0.4 + Math.random() * 0.8,
  }))

  let pointerX = width / 2
  let pointerY = height / 2
  let pointerActive = false
  if (!coarse) {
    window.addEventListener(
      'pointermove',
      (e) => {
        pointerX = e.clientX
        pointerY = e.clientY
        pointerActive = true
      },
      { passive: true },
    )
  }

  let running = true
  document.addEventListener('visibilitychange', () => {
    running = !document.hidden
  })

  gsap.ticker.add((time) => {
    if (!running) return
    ctx.clearRect(0, 0, width, height)

    for (const f of flies) {
      // gentle random wander
      f.vx += (Math.random() - 0.5) * 0.02
      f.vy += (Math.random() - 0.5) * 0.02

      // weak drift toward the cursor — attracted, never chasing
      if (pointerActive) {
        f.vx += (pointerX - f.x) * 0.000012
        f.vy += (pointerY - f.y) * 0.000012
      }

      const speed = Math.hypot(f.vx, f.vy)
      if (speed > MAX_SPEED) {
        f.vx = (f.vx / speed) * MAX_SPEED
        f.vy = (f.vy / speed) * MAX_SPEED
      }

      f.x += f.vx
      f.y += f.vy

      // wrap softly around edges
      if (f.x < -20) f.x = width + 20
      if (f.x > width + 20) f.x = -20
      if (f.y < -20) f.y = height + 20
      if (f.y > height + 20) f.y = -20

      const twinkle = 0.25 + 0.75 * Math.abs(Math.sin(f.phase + time * f.speed))
      const size = f.r * 8
      ctx.globalAlpha = twinkle * 0.8
      ctx.drawImage(sprite, f.x - size / 2, f.y - size / 2, size, size)
    }
    ctx.globalAlpha = 1
  })
}
