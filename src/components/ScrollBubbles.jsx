import { useEffect, useRef } from 'react'

/**
 * Spawns bubbles that float upward when the user scrolls down.
 * Canvas overlay — pointer-events: none, fixed, full-screen.
 */
export default function ScrollBubbles() {
  const canvasRef = useRef(null)
  const bubblesRef = useRef([])
  const lastScrollY = useRef(window.scrollY)
  const rafRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let w = window.innerWidth
    let h = window.innerHeight

    const resize = () => {
      w = canvas.width = window.innerWidth
      h = canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    // Spawn bubbles on downward scroll
    const onScroll = () => {
      const y = window.scrollY
      const delta = y - lastScrollY.current
      lastScrollY.current = y

      if (delta <= 0) return // only on scroll-down

      // Number of bubbles proportional to scroll speed
      const count = Math.min(Math.floor(Math.abs(delta) * 0.18) + 1, 4)
      for (let i = 0; i < count; i++) {
        const size = 3 + Math.random() * 9
        bubblesRef.current.push({
          x: Math.random() * w,
          y: h + size,          // start just below viewport
          r: size / 2,
          vy: -(0.6 + Math.random() * 1.4),   // upward speed
          vx: (Math.random() - 0.5) * 0.4,    // slight horizontal drift
          wobble: Math.random() * Math.PI * 2, // phase offset
          wobbleSpeed: 0.025 + Math.random() * 0.03,
          opacity: 0.35 + Math.random() * 0.45,
          life: 1,              // 1 = full, 0 = dead
          decay: 0.004 + Math.random() * 0.004,
        })
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    // Animation loop
    const draw = () => {
      ctx.clearRect(0, 0, w, h)

      bubblesRef.current = bubblesRef.current.filter(b => b.life > 0 && b.y > -b.r * 2)

      for (const b of bubblesRef.current) {
        b.wobble += b.wobbleSpeed
        b.x += b.vx + Math.sin(b.wobble) * 0.35
        b.y += b.vy
        b.life -= b.decay

        const alpha = b.opacity * b.life

        // Bubble ring
        ctx.beginPath()
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(26, 222, 200, ${alpha * 0.85})`
        ctx.lineWidth = 0.9
        ctx.stroke()

        // Interior fill (very translucent)
        ctx.beginPath()
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(26, 222, 200, ${alpha * 0.06})`
        ctx.fill()

        // Specular highlight
        ctx.beginPath()
        ctx.arc(b.x - b.r * 0.3, b.y - b.r * 0.35, b.r * 0.22, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha * 0.55})`
        ctx.fill()
      }

      rafRef.current = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed', inset: 0,
        zIndex: 10, pointerEvents: 'none',
        width: '100%', height: '100%',
      }}
    />
  )
}
