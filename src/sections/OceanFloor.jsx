import { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Github, Linkedin, Mail } from 'lucide-react'

// ─── Math helpers ─────────────────────────────────────────────────────────────

function cubicBezier(t, p0, p1, p2, p3) {
  const u = 1 - t
  return u * u * u * p0 + 3 * u * u * t * p1 + 3 * u * t * t * p2 + t * t * t * p3
}

// ─── Tentacle definitions ─────────────────────────────────────────────────────
// bx/by = base position (fraction of canvas), c1/c2 = bezier controls, tx/ty = tip
// layer 0 = deep background, 1 = midground, 2 = foreground

const TENTACLES = [
  // ── Background (blurred, low opacity) ──────────────────────────────────────
  { bx:.16, by:1.01, c1x:.23, c1y:.63, c2x:.09, c2y:.30, tx:.14, ty:.03, w:24, spd:.40, amp:.022, off:0.0, layer:0 },
  { bx:.50, by:1.01, c1x:.43, c1y:.67, c2x:.57, c2y:.31, tx:.51, ty:.05, w:19, spd:.32, amp:.018, off:2.1, layer:0 },
  { bx:.84, by:1.01, c1x:.78, c1y:.61, c2x:.90, c2y:.34, tx:.85, ty:.04, w:22, spd:.38, amp:.020, off:4.3, layer:0 },
  // ── Midground ──────────────────────────────────────────────────────────────
  { bx:.28, by:1.02, c1x:.36, c1y:.59, c2x:.20, c2y:.26, tx:.27, ty:.02, w:40, spd:.52, amp:.033, off:1.5, layer:1 },
  { bx:.63, by:1.02, c1x:.56, c1y:.63, c2x:.70, c2y:.28, tx:.64, ty:.01, w:36, spd:.46, amp:.028, off:3.8, layer:1 },
  { bx:.77, by:1.02, c1x:.83, c1y:.58, c2x:.71, c2y:.30, tx:.76, ty:.02, w:34, spd:.50, amp:.030, off:5.9, layer:1 },
  // ── Foreground (massive, detailed) ─────────────────────────────────────────
  { bx:.06, by:1.05, c1x:.14, c1y:.55, c2x:.00, c2y:.22, tx:.07, ty:.00, w:68, spd:.58, amp:.042, off:0.8, layer:2 },
  { bx:.44, by:1.05, c1x:.36, c1y:.57, c2x:.52, c2y:.22, tx:.44, ty:.00, w:80, spd:.48, amp:.048, off:2.6, layer:2 },
  { bx:.93, by:1.05, c1x:.85, c1y:.55, c2x:1.01,c2y:.26, tx:.93, ty:.01, w:72, spd:.55, amp:.044, off:4.1, layer:2 },
]

// Pre-filtered tentacle layers — avoids 3x .filter() calls inside the 60fps draw loop
const T_LAYERS = [0, 1, 2].map(layer => TENTACLES.filter(t => t.layer === layer))

// Sediment particles
const PARTICLES = Array.from({ length: 60 }, (_, i) => ({
  x: Math.random(),
  y: Math.random(),
  r: 0.4 + Math.random() * 1.4,
  spd: 0.015 + Math.random() * 0.025,
  drift: (Math.random() - 0.5) * 0.008,
  opacity: 0.05 + Math.random() * 0.18,
}))

// ─── Canvas drawing functions ─────────────────────────────────────────────────

function drawTentacle(ctx, t, cW, cH, elapsed, revealProgress) {
  // Layer-staggered reveal: background rises first, then mid, then fg
  const layerDelay = t.layer * 0.22
  const rise = Math.max(0, Math.min(1, (revealProgress - layerDelay) / (1 - layerDelay + 0.001)))
  // Animate base Y from off-screen bottom to final position
  const byCurrent = t.by + (1 - rise) * 0.35

  const tt = elapsed * 0.001 * t.spd + t.off
  const wob1 = Math.sin(tt) * t.amp
  const wob2 = Math.cos(tt * 1.35) * t.amp * 0.55
  const wob3 = Math.sin(tt * 0.72 + 1.1) * t.amp * 0.28

  const bx = (t.bx + wob1 * 0.15) * cW,  by = byCurrent * cH
  const c1x = (t.c1x + wob1) * cW,        c1y = t.c1y * cH
  const c2x = (t.c2x + wob2) * cW,        c2y = t.c2y * cH
  const tx  = (t.tx  + wob3) * cW,        ty  = t.ty  * cH

  const baseOpacity = t.layer === 0 ? 0.45 : t.layer === 1 ? 0.78 : 0.98
  const segments = 40

  for (let i = 0; i < segments; i++) {
    const t0 = i / segments
    const t1 = (i + 1) / segments

    const x0 = cubicBezier(t0, bx, c1x, c2x, tx)
    const y0 = cubicBezier(t0, by, c1y, c2y, ty)
    const x1 = cubicBezier(t1, bx, c1x, c2x, tx)
    const y1 = cubicBezier(t1, by, c1y, c2y, ty)

    // Taper: cubic falloff from thick base to hair-thin tip
    const taper = Math.pow(1 - t0, 1.6)
    const segW = t.w * taper + 0.5

    // Colour: deep violet at base → blue-purple at mid → teal hint at tip
    const r = Math.round(55  - t0 * 25)
    const g = Math.round(8   - t0 * 5)
    const b = Math.round(105 + t0 * 55)

    // Main body stroke
    ctx.beginPath()
    ctx.moveTo(x0, y0)
    ctx.lineTo(x1, y1)
    ctx.lineWidth  = segW
    ctx.strokeStyle = `rgba(${r},${g},${b},${baseOpacity})`
    ctx.lineCap    = 'round'
    ctx.stroke()

    // Bioluminescent edge shimmer
    ctx.beginPath()
    ctx.moveTo(x0, y0)
    ctx.lineTo(x1, y1)
    ctx.lineWidth  = segW * 0.18
    ctx.strokeStyle = `rgba(130,65,230,${baseOpacity * 0.55})`
    ctx.stroke()

    // Suckers — every 4 segments, but only where tentacle is thick enough
    if (i % 4 === 2 && t0 > 0.04 && t0 < 0.93) {
      const sr = segW * 0.32
      if (sr > 1.8) {
        ctx.beginPath()
        ctx.arc(x0, y0, sr, 0, Math.PI * 2)
        ctx.fillStyle = '#050110'
        ctx.fill()
        ctx.beginPath()
        ctx.arc(x0, y0, sr, 0, Math.PI * 2)
        ctx.lineWidth  = 0.9
        ctx.strokeStyle = `rgba(160,100,255,${baseOpacity * 0.65})`
        ctx.stroke()
      }
    }
  }
}

function drawKrakenEye(ctx, cx, cy, radius, elapsed) {
  const pulse  = 0.65 + Math.sin(elapsed * 0.0008) * 0.35
  const t      = elapsed * 0.001
  const blinkT = t % 9 // 9-second blink cycle
  const blink  = blinkT > 8.7 ? Math.max(0.05, 1 - (blinkT - 8.7) / 0.3) : 1

  // Outer ambient glow
  const grd = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius * 4.5)
  grd.addColorStop(0,   `rgba(210,145,25,${0.35 * pulse})`)
  grd.addColorStop(0.45,`rgba(160,85,8,${0.18 * pulse})`)
  grd.addColorStop(1,   'rgba(0,0,0,0)')
  ctx.beginPath()
  ctx.arc(cx, cy, radius * 4.5, 0, Math.PI * 2)
  ctx.fillStyle = grd
  ctx.fill()

  // Sclera / iris
  ctx.beginPath()
  ctx.ellipse(cx, cy, radius, radius * blink, 0, 0, Math.PI * 2)
  ctx.fillStyle = `rgba(175,105,18,${0.85 * pulse})`
  ctx.fill()

  // Inner iris ring
  ctx.beginPath()
  ctx.ellipse(cx, cy, radius * 0.72, radius * 0.72 * blink, 0, 0, Math.PI * 2)
  ctx.fillStyle = `rgba(130,72,8,${0.95 * pulse})`
  ctx.fill()

  // Vertical slit pupil
  ctx.beginPath()
  ctx.ellipse(cx, cy, radius * 0.14, radius * 0.62 * blink, 0, 0, Math.PI * 2)
  ctx.fillStyle = 'rgba(2,0,5,0.97)'
  ctx.fill()

  // Specular highlight
  const hl = radius * 0.22
  ctx.beginPath()
  ctx.ellipse(cx - hl, cy - hl * 1.2, hl * 0.65, hl * 0.42, -0.5, 0, Math.PI * 2)
  ctx.fillStyle = `rgba(255,255,255,${0.38 * pulse})`
  ctx.fill()
}

function drawFloor(ctx, cW, cH) {
  const fH = cH * 0.14
  const grad = ctx.createLinearGradient(0, cH - fH, 0, cH)
  grad.addColorStop(0,   'rgba(22,8,42,0)')
  grad.addColorStop(0.3, 'rgba(18,6,32,0.85)')
  grad.addColorStop(1,   'rgba(10,3,20,1)')
  ctx.fillStyle = grad
  ctx.fillRect(0, cH - fH, cW, fH)

  // Mounds / rocks at the bottom
  const mounds = [
    { cx:.08, w:130, h:28 }, { cx:.22, w:80,  h:16 }, { cx:.36, w:180, h:32 },
    { cx:.52, w:100, h:22 }, { cx:.66, w:140, h:26 }, { cx:.80, w:90,  h:18 },
    { cx:.93, w:160, h:30 },
  ]
  ctx.fillStyle = 'rgba(15,5,28,0.92)'
  mounds.forEach(m => {
    ctx.beginPath()
    ctx.ellipse(m.cx * cW, cH + 2, m.w, m.h, 0, 0, Math.PI * 2)
    ctx.fill()
  })
}

function drawParticles(ctx, cW, cH, elapsed) {
  PARTICLES.forEach(p => {
    const y = ((p.y + elapsed * 0.00001 * p.spd) % 1) * cH
    const x = ((p.x + elapsed * 0.000001 * p.drift * 10 + 10) % 1) * cW
    ctx.beginPath()
    ctx.arc(x, y, p.r, 0, Math.PI * 2)
    ctx.fillStyle = `rgba(180,200,255,${p.opacity})`
    ctx.fill()
  })
}

// ─── Main section component ───────────────────────────────────────────────────

export default function OceanFloor() {
  const canvasRef    = useRef()
  const animRef      = useRef()
  const startRef     = useRef(null)
  const revealRef    = useRef(null) // time when section entered view

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    const resize = () => {
      canvas.width  = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    resize()
    window.addEventListener('resize', resize)

    // Trigger reveal when section becomes visible
    const observer = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && revealRef.current === null)
        revealRef.current = performance.now()
    }, { threshold: 0.05 })
    observer.observe(canvas)

    const draw = (now) => {
      if (startRef.current === null) startRef.current = now
      const elapsed = now - startRef.current
      const revealProgress = revealRef.current !== null
        ? Math.min(1, (now - revealRef.current) / 3800) // 3.8s rise
        : 0

      const cW = canvas.width, cH = canvas.height
      ctx.clearRect(0, 0, cW, cH)

      // Sediment
      drawParticles(ctx, cW, cH, elapsed)

      // Ocean floor substrate
      drawFloor(ctx, cW, cH)

      // Tentacles — back to front
      T_LAYERS[0].forEach(t => drawTentacle(ctx, t, cW, cH, elapsed, revealProgress))
      T_LAYERS[1].forEach(t => drawTentacle(ctx, t, cW, cH, elapsed, revealProgress))

      // Kraken eye (fades in after bg tentacles)
      if (revealProgress > 0.28) {
        const ep = Math.min(1, (revealProgress - 0.28) / 0.55)
        ctx.globalAlpha = ep
        drawKrakenEye(ctx, cW * 0.5, cH * 0.42, cH * 0.055 * ep, elapsed)
        ctx.globalAlpha = 1
      }

      // Foreground tentacles (in front of eye)
      T_LAYERS[2].forEach(t => drawTentacle(ctx, t, cW, cH, elapsed, revealProgress))

      animRef.current = requestAnimationFrame(draw)
    }

    animRef.current = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(animRef.current)
      window.removeEventListener('resize', resize)
      observer.disconnect()
    }
  }, [])

  return (
    <section
      id="oceanfloor"
      style={{
        position: 'relative',
        minHeight: '100vh',
        background: 'radial-gradient(ellipse 100% 80% at 50% 100%, #0d0520 0%, #060210 40%, #010408 100%)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Canvas — Kraken lives here */}
      <canvas
        ref={canvasRef}
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
      />

      {/* Depth gradient from above section */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'linear-gradient(to bottom, rgba(1,4,8,0.7) 0%, transparent 30%)',
      }} />

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: 'relative', zIndex: 10,
          textAlign: 'center', padding: '2rem',
          maxWidth: 600,
        }}
      >
        {/* Section label */}
        <div style={{
          fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.3em',
          textTransform: 'uppercase', color: '#6040a0', marginBottom: '1.2rem',
        }}>
          500m below surface
        </div>

        <h2 style={{
          fontFamily: "'Syne', sans-serif",
          fontSize: 'clamp(2rem, 5vw, 3.5rem)',
          fontWeight: 800, lineHeight: 1.1,
          color: '#c8a8f8',
          marginBottom: '0.75rem',
          textShadow: '0 0 40px rgba(140,80,255,0.5)',
        }}>
          Find me in the deep.
        </h2>

        <p style={{
          fontSize: '1rem', color: 'rgba(180,140,255,0.6)',
          lineHeight: 1.7, marginBottom: '2.5rem',
          fontFamily: "'Inter', sans-serif",
        }}>
          Whether you're building something audacious or just want to say hello,
          I surface for interesting conversations.
        </p>

        {/* Social links */}
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '3rem' }}>
          {[
            { icon: <Github size={18} />, label: 'GitHub',   href: 'https://github.com/SenpaiSVT?tab=repositories' },
            { icon: <Linkedin size={18}/>, label: 'LinkedIn', href: 'https://www.linkedin.com/in/donnie-chiang' },
            { icon: <Mail size={18} />,   label: 'Email',    href: 'mailto:d8chiang@gmail.com' },
          ].map(link => (
            <motion.a
              key={link.label}
              href={link.href}
              target="_blank" rel="noopener noreferrer"
              whileHover={{ scale: 1.08, boxShadow: '0 0 30px rgba(130,70,220,0.5)' }}
              whileTap={{ scale: 0.96 }}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                padding: '0.75rem 1.5rem', borderRadius: '12px',
                background: 'rgba(50,20,90,0.45)',
                border: '1px solid rgba(120,70,200,0.35)',
                color: '#c8a8f8', fontFamily: "'Inter', sans-serif",
                fontSize: '0.875rem', fontWeight: 500,
                backdropFilter: 'blur(12px)',
                textDecoration: 'none',
                transition: 'border-color 0.2s',
              }}
            >
              {link.icon}
              {link.label}
            </motion.a>
          ))}
        </div>

        {/* Copyright */}
        <p style={{
          fontSize: '0.72rem', color: 'rgba(120,80,180,0.45)',
          fontFamily: "'Inter', sans-serif", letterSpacing: '0.05em',
        }}>
          © 2025 Donnie Chiang · Made with curiosity &amp; caffeine
        </p>
      </motion.div>
    </section>
  )
}
