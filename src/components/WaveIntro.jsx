import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

/**
 * Pure-CSS overlay animation — avoids Framer Motion quirks on fixed elements.
 *
 * Phase timeline:
 *   PRE   (0ms)       → overlay off-screen below (translateY 100%)
 *   IN    (50ms)      → CSS transition slides overlay up to cover screen (0.88s)
 *   OUT   (2400ms)    → CSS transition slides overlay away upward (0.95s)
 *   DONE  (3500ms)    → component unmounts
 */

const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)'

export default function WaveIntro() {
  const [phase, setPhase] = useState('pre')

  useEffect(() => {
    const t0 = setTimeout(() => setPhase('in'),   50)
    const t1 = setTimeout(() => setPhase('out'),  2400)
    const t2 = setTimeout(() => setPhase('done'), 3500)
    return () => { clearTimeout(t0); clearTimeout(t1); clearTimeout(t2) }
  }, [])

  if (phase === 'done') return null

  const transform =
    phase === 'pre'  ? 'translateY(100%)' :
    phase === 'out'  ? 'translateY(-108%)' :
    'translateY(0)'

  const transition =
    phase === 'in'  ? `transform 0.88s ${EASE}` :
    phase === 'out' ? `transform 0.95s ${EASE}` :
    'none'

  return (
    <div
      style={{
        position: 'fixed', inset: 0, zIndex: 9000,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        overflow: 'visible',
        transform, transition,
        willChange: 'transform',
      }}
    >
      {/* Ocean gradient — warm */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(160deg, #070E22 0%, #0D2344 35%, #133360 62%, #0A5878 85%, #007282 100%)',
      }} />

      {/* Warm coral orb */}
      <div style={{
        position: 'absolute', top: '8%', right: '5%', pointerEvents: 'none',
        width: 420, height: 420, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(255,123,82,0.10) 0%, rgba(255,171,64,0.05) 45%, transparent 70%)',
      }} />

      {/* Pulsing radial glow */}
      <div className="intro-glow" style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'radial-gradient(ellipse 70% 50% at 50% 50%, rgba(0,203,184,0.16) 0%, transparent 70%)',
        animation: 'introGlow 3s ease-in-out infinite',
      }} />

      {/* Name — Framer Motion only for inner fade-in */}
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 0.6, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        style={{ position: 'relative', zIndex: 2, textAlign: 'center' }}
      >
        <div style={{
          fontFamily: 'Syne, sans-serif',
          fontWeight: 800,
          fontSize: 'clamp(2.5rem, 7vw, 5.5rem)',
          color: '#E0F7FA',
          letterSpacing: '-0.025em',
          lineHeight: 1.05,
          marginBottom: '0.65rem',
        }}>
          Donnie Chiang
        </div>
        <div style={{
          fontFamily: 'Inter, sans-serif',
          fontWeight: 400,
          fontSize: 'clamp(0.7rem, 1.4vw, 0.875rem)',
          color: '#4DD0E1',
          letterSpacing: '0.38em',
          textTransform: 'uppercase',
        }}>
          Portfolio
        </div>
      </motion.div>

      {/* Wavy top edge — leading crest as overlay enters */}
      <div style={{
        position: 'absolute', top: -76, left: 0, right: 0, height: 80,
        pointerEvents: 'none',
      }}>
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none"
          style={{ width: '100%', height: '100%', display: 'block' }}>
          <path
            fill="#070E22"
            d="M0 40 C180 5 360 75 540 40 C720 5 900 75 1080 40 C1260 5 1440 75 1440 40 L1440 80 L0 80 Z"
          />
        </svg>
      </div>

      {/* Wavy bottom edge — trailing trough as overlay exits */}
      <div style={{
        position: 'absolute', bottom: -76, left: 0, right: 0, height: 80,
        pointerEvents: 'none',
      }}>
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none"
          style={{ width: '100%', height: '100%', display: 'block' }}>
          <path
            fill="#070E22"
            d="M0 40 C180 75 360 5 540 40 C720 75 900 5 1080 40 C1260 75 1440 5 1440 40 L1440 0 L0 0 Z"
          />
        </svg>
      </div>

      <style>{`
        @keyframes introGlow {
          0%, 100% { opacity: 0.4; }
          50%       { opacity: 0.8; }
        }
      `}</style>
    </div>
  )
}
