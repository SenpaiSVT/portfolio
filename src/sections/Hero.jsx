import { useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import WaveDivider from '../components/WaveDivider'
import AquariumR3F from '../components/AquariumR3F'

const BUBBLES = [
  { size: 7,  x: '6%',  delay: 0,   dur: 13 },
  { size: 4,  x: '17%', delay: 2.5, dur: 9  },
  { size: 11, x: '29%', delay: 1,   dur: 16 },
  { size: 5,  x: '44%', delay: 4,   dur: 11 },
  { size: 9,  x: '57%', delay: 0.5, dur: 14 },
  { size: 6,  x: '69%', delay: 3,   dur: 10 },
  { size: 12, x: '80%', delay: 1.5, dur: 17 },
  { size: 4,  x: '91%', delay: 5,   dur: 8  },
  { size: 8,  x: '97%', delay: 2,   dur: 12 },
]

export default function Hero() {
  const ref = useRef(null)
  const [heroShaking, setHeroShaking] = useState(false)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })

  const handleMosaImpact = () => {
    setHeroShaking(true)
    setTimeout(() => setHeroShaking(false), 600)
  }

  // Keep only the two transforms used on actual content
  const contentY  = useTransform(scrollYProgress, [0, 1], ['0%',  '12%'])
  const opacity   = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  return (
    <section
      ref={ref}
      id="hero"
      style={{
        position: 'relative', minHeight: '100vh',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        overflow: 'hidden', padding: '0 2rem',
        animation: heroShaking ? 'aquaShake 0.55s ease-out' : 'none',
      }}
    >
      {/* Ocean gradient — cyan surface → vivid blue → deep indigo */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(175deg, #22cce8 0%, #1298d8 18%, #0d78c0 38%, #0a56a4 58%, #083888 78%, #062470 100%)',
      }} />
      {/* Warm sunlight shaft from above-center */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'radial-gradient(ellipse 55% 55% at 50% -5%, rgba(120,220,255,0.22) 0%, rgba(80,180,255,0.08) 45%, transparent 70%)',
      }} />
      {/* Warm coral tint — bottom right depth cue */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'radial-gradient(ellipse 50% 40% at 80% 100%, rgba(60,100,200,0.18) 0%, transparent 60%)',
      }} />

      {/* 3D Aquarium — fish + Mosasaurus live behind everything */}
      <AquariumR3F onShake={handleMosaImpact} />

      {/* Coral warmth orb — top right (static, no scroll-driven transform) */}
      <div style={{ position: 'absolute', top: '8%', right: '5%', pointerEvents: 'none' }}>
        <div style={{
          width: 580, height: 580, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,123,82,0.13) 0%, rgba(255,171,64,0.06) 45%, transparent 70%)',
        }} />
      </div>

      {/* Teal glow — bottom left (static) */}
      <div style={{ position: 'absolute', bottom: '10%', left: '-5%', pointerEvents: 'none' }}>
        <div style={{
          width: 460, height: 460, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0,200,180,0.12) 0%, transparent 70%)',
        }} />
      </div>

      {/* Golden centre haze */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'radial-gradient(ellipse 60% 40% at 50% 70%, rgba(255,208,80,0.04) 0%, transparent 70%)',
      }} />

      {/* Bubbles */}
      {BUBBLES.map((b, i) => (
        <div key={i} style={{
          position: 'absolute', bottom: '-3%', left: b.x,
          width: b.size, height: b.size, borderRadius: '50%',
          border: '1px solid rgba(26,222,200,0.5)',
          background: 'rgba(26,222,200,0.07)',
          animation: `bubbleRise ${b.dur}s ${b.delay}s linear infinite`,
          pointerEvents: 'none',
        }} />
      ))}

      {/* ── Content — parallaxes up gently as you scroll ── */}
      <motion.div
        style={{ y: contentY, opacity, position: 'relative', zIndex: 2, textAlign: 'center', maxWidth: 920 }}
      >
        {/* Status pill */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
            padding: '0.4rem 1.1rem', borderRadius: '100px', marginBottom: '2.25rem',
            background: 'rgba(0,203,184,0.12)', border: '1px solid rgba(0,203,184,0.3)',
          }}
        >
          <span style={{
            width: 7, height: 7, borderRadius: '50%', background: '#1ADEC8',
            display: 'inline-block', animation: 'pulseGlow 2.2s ease-in-out infinite',
          }} />
          <span style={{ fontSize: '0.8rem', fontWeight: 500, color: '#80F5E8', letterSpacing: '0.06em' }}>
            Nanotechnology Engineering · University of Waterloo
          </span>
        </motion.div>

        {/* "Donnie" — slides in from left */}
        <div style={{ overflow: 'hidden', marginBottom: '0.2rem' }}>
          <motion.h1
            initial={{ x: -60, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.95, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            style={{
              fontSize: 'clamp(3.5rem, 10vw, 8.5rem)',
              fontWeight: 800, lineHeight: 1.0,
              color: '#D8F4FF', letterSpacing: '-0.035em',
            }}
          >
            Donnie
          </motion.h1>
        </div>

        {/* "Chiang." — slides in from right, warm shimmer gradient */}
        <div style={{ overflow: 'hidden', marginBottom: '1.75rem' }}>
          <motion.h1
            initial={{ x: 60, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.95, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
            style={{
              fontSize: 'clamp(3.5rem, 10vw, 8.5rem)',
              fontWeight: 800, lineHeight: 1.0, letterSpacing: '-0.035em',
              background: 'linear-gradient(120deg, #1ADEC8 0%, #00ECDA 30%, #FFAB40 60%, #FF7B52 100%)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              backgroundSize: '200% auto',
              animation: 'shimmer 5s linear infinite',
            }}
          >
            Chiang.
          </motion.h1>
        </div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.65 }}
          style={{
            fontSize: 'clamp(1rem, 2vw, 1.175rem)',
            color: '#5096AF', maxWidth: 560, margin: '0 auto 2.5rem',
            lineHeight: 1.8, fontWeight: 300,
          }}
        >
          Engineering at the nanoscale. Creating at every scale.
          A curious mind living at the intersection of science and art.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.85 }}
          style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}
        >
          <motion.button
            whileHover={{ scale: 1.06, boxShadow: '0 0 50px rgba(0,203,184,0.35)' }}
            whileTap={{ scale: 0.97 }}
            onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
            style={{
              padding: '0.9rem 2.2rem', borderRadius: '12px', border: 'none',
              background: 'linear-gradient(135deg, #00A896, #00CBB8)',
              color: '#EAF9FF', fontWeight: 600, fontSize: '0.9375rem',
              fontFamily: 'Inter, sans-serif', cursor: 'pointer', letterSpacing: '0.01em',
            }}
          >
            Explore My Work
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05, borderColor: 'rgba(26,222,200,0.55)', color: '#B8FAF3' }}
            whileTap={{ scale: 0.97 }}
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            style={{
              padding: '0.9rem 2.2rem', borderRadius: '12px', cursor: 'pointer',
              background: 'rgba(16,38,70,0.4)', border: '1px solid rgba(26,222,200,0.25)',
              color: '#60A8BF', fontWeight: 500, fontSize: '0.9375rem',
              fontFamily: 'Inter, sans-serif', transition: 'border-color 0.2s, color 0.2s',
              backdropFilter: 'blur(10px)',
            }}
          >
            View Projects
          </motion.button>
        </motion.div>
      </motion.div>

      {/* Scroll nudge */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
        style={{
          position: 'absolute', bottom: '5.5rem', left: '50%', transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem',
          color: '#285F72', background: 'none', border: 'none', cursor: 'pointer',
          fontSize: '0.62rem', letterSpacing: '0.16em', textTransform: 'uppercase',
          fontFamily: 'Inter, sans-serif',
        }}
      >
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}>
          <ArrowDown size={15} />
        </motion.div>
        Scroll
      </motion.button>

      {/* Wave into About */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0 }}>
        <WaveDivider fill="#0D3D70" />
      </div>
    </section>
  )
}
