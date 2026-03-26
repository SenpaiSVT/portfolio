import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// ─── Fish SVG Components ──────────────────────────────────────────────────────

function TropicalFish({ color, scale = 1, flip = false }) {
  const accent = color
  return (
    <svg
      width={72 * scale} height={44 * scale}
      viewBox="0 0 72 44"
      style={{ transform: flip ? 'scaleX(-1)' : 'none', overflow: 'visible' }}
    >
      {/* Tail fin */}
      <polygon points="60,22 72,8 72,36" fill={accent} opacity="0.88" />
      {/* Body */}
      <ellipse cx="34" cy="22" rx="26" ry="14" fill={accent} />
      {/* Belly highlight */}
      <ellipse cx="32" cy="26" rx="17" ry="7" fill="rgba(255,255,255,0.14)" />
      {/* Dorsal fin */}
      <polygon points="24,8 36,6 30,20" fill={accent} opacity="0.78" />
      {/* Pectoral fin */}
      <ellipse cx="26" cy="28" rx="9" ry="5" transform="rotate(22 26 28)" fill={accent} opacity="0.72" />
      {/* Vertical stripe */}
      <path d="M20,10 Q22,10 22,34" stroke="rgba(0,0,0,0.2)" strokeWidth="3" fill="none" />
      {/* Eye ring */}
      <circle cx="13" cy="19" r="5.5" fill="rgba(255,255,255,0.92)" />
      <circle cx="13" cy="19" r="3.5" fill="#0a0a1a" />
      <circle cx="14.2" cy="17.8" r="1.3" fill="rgba(255,255,255,0.8)" />
      {/* Mouth */}
      <path d="M3,22 Q7,25 7,22" stroke="rgba(0,0,0,0.3)" strokeWidth="1" fill="none" />
    </svg>
  )
}

function SlimFish({ color, scale = 1, flip = false }) {
  return (
    <svg
      width={96 * scale} height={28 * scale}
      viewBox="0 0 96 28"
      style={{ transform: flip ? 'scaleX(-1)' : 'none', overflow: 'visible' }}
    >
      {/* Tail */}
      <polygon points="80,14 96,3 96,25" fill={color} opacity="0.88" />
      {/* Body */}
      <ellipse cx="46" cy="14" rx="38" ry="9" fill={color} />
      {/* Belly */}
      <ellipse cx="44" cy="16" rx="26" ry="5" fill="rgba(255,255,255,0.1)" />
      {/* Dorsal fin */}
      <polygon points="36,5 52,4 44,13" fill={color} opacity="0.72" />
      {/* Eye */}
      <circle cx="12" cy="12" r="4" fill="rgba(255,255,255,0.9)" />
      <circle cx="12" cy="12" r="2.5" fill="#0a0a1a" />
      <circle cx="13" cy="11" r="1" fill="rgba(255,255,255,0.8)" />
      {/* Mouth */}
      <path d="M2,14 Q5,17 5,14" stroke="rgba(0,0,0,0.25)" strokeWidth="0.8" fill="none" />
    </svg>
  )
}

function AngelFish({ color, scale = 1, flip = false }) {
  return (
    <svg
      width={50 * scale} height={64 * scale}
      viewBox="0 0 50 64"
      style={{ transform: flip ? 'scaleX(-1)' : 'none', overflow: 'visible' }}
    >
      {/* Tail fin (trailing, horizontal) */}
      <polygon points="38,32 50,20 50,44" fill={color} opacity="0.85" />
      {/* Body – tall oval */}
      <ellipse cx="22" cy="32" rx="18" ry="24" fill={color} />
      {/* Belly */}
      <ellipse cx="20" cy="36" rx="11" ry="14" fill="rgba(255,255,255,0.12)" />
      {/* Top dorsal (very tall) */}
      <polygon points="12,8 28,8 20,28" fill={color} opacity="0.8" />
      {/* Bottom dorsal */}
      <polygon points="12,56 28,56 20,36" fill={color} opacity="0.8" />
      {/* Stripes */}
      <path d="M16,10 Q18,10 18,54" stroke="rgba(0,0,0,0.22)" strokeWidth="3.5" fill="none" />
      <path d="M24,12 Q26,12 26,52" stroke="rgba(0,0,0,0.15)" strokeWidth="2.5" fill="none" />
      {/* Eye */}
      <circle cx="10" cy="29" r="5" fill="rgba(255,255,255,0.9)" />
      <circle cx="10" cy="29" r="3" fill="#0a0a1a" />
      <circle cx="11" cy="28" r="1.2" fill="rgba(255,255,255,0.8)" />
    </svg>
  )
}

// ─── Mosasaurus SVG ───────────────────────────────────────────────────────────

function MosasaurusSVG({ jawOpen }) {
  // Faces LEFT — head at left, tail at right
  const jawDrop = jawOpen ? 28 : 0
  return (
    <svg viewBox="0 0 700 210" width="700" height="210" style={{ overflow: 'visible' }}>

      {/* ── TAIL FLUKES ── */}
      <path d="M615,98 Q650,72 688,46 Q698,38 694,52 Q680,68 672,83" fill="#1A5C42" />
      <path d="M615,112 Q650,138 688,165 Q698,172 694,158 Q680,142 672,117" fill="#1A5C42" />
      {/* Tail web */}
      <path d="M600,84 Q636,105 672,83 Q672,117 636,105 Q600,126 600,84Z" fill="#1A5C42" />

      {/* ── REAR BODY (tapers toward tail) ── */}
      <path
        d="M420,82 Q500,72 600,84 Q600,126 500,133 Q420,128 420,82Z"
        fill="#1E6649"
      />

      {/* ── MAIN BODY ELLIPSE ── */}
      <ellipse cx="295" cy="105" rx="162" ry="50" fill="#1E6649" />

      {/* ── NECK ── */}
      <path
        d="M148,90 Q136,95 132,105 Q136,115 148,120 Q162,115 165,105 Q162,95 148,90Z"
        fill="#1E6649"
      />

      {/* ── UPPER JAW ── */}
      <path
        d="M145,93 Q108,86 58,82 Q28,80 8,83 Q0,87 0,93 Q0,98 8,100 Q28,102 58,101 Q108,99 145,99 Q154,97 157,93Z"
        fill="#1E6649"
      />

      {/* ── LOWER JAW (translates down when open) ── */}
      <path
        d={jawOpen
          ? `M145,${111+jawDrop} Q108,${116+jawDrop} 58,${121+jawDrop} Q28,${123+jawDrop} 8,${120+jawDrop} Q0,${117+jawDrop} 0,${113+jawDrop} Q0,107 8,100 Q28,102 58,101 Q108,99 145,99 Q154,101 157,${111+jawDrop}Z`
          : "M145,111 Q108,114 58,116 Q28,117 8,114 Q0,112 0,108 Q0,104 8,100 Q28,102 58,101 Q108,99 145,99 Q154,101 157,111Z"
        }
        fill="#154D38"
      />

      {/* ── TEETH UPPER (pointing down) ── */}
      {[12, 26, 40, 55, 69, 83, 97, 112, 126].map((x, i) => (
        <polygon
          key={`tu${i}`}
          points={`${x},99 ${x+7},99 ${x+3.5},111`}
          fill="rgba(240,235,210,0.95)"
        />
      ))}

      {/* ── TEETH LOWER (pointing up, only when open) ── */}
      {jawOpen && [18, 33, 48, 63, 77, 91, 106, 120].map((x, i) => (
        <polygon
          key={`tl${i}`}
          points={`${x},${106+jawDrop} ${x+7},${106+jawDrop} ${x+3.5},${94}`}
          fill="rgba(235,230,200,0.9)"
        />
      ))}

      {/* ── TONGUE (visible when jaw open) ── */}
      {jawOpen && (
        <path
          d={`M18,${100} Q60,${105+jawDrop*0.7} 120,${103+jawDrop*0.5}`}
          stroke="#cc3344" strokeWidth="5" fill="none" strokeLinecap="round" opacity="0.85"
        />
      )}

      {/* ── EYE ── */}
      <circle cx="152" cy="89" r="13" fill="#E8C84A" />
      <circle cx="152" cy="89" r="9" fill="#110800" />
      {/* Slit pupil */}
      <ellipse cx="152" cy="89" rx="2.5" ry="7" fill="#000" />
      <circle cx="155" cy="86" r="3" fill="rgba(255,255,255,0.75)" />
      <circle cx="152" cy="89" r="13" fill="none" stroke="#B8960A" strokeWidth="2" />

      {/* ── NOSTRIL ── */}
      <ellipse cx="122" cy="84" rx="5" ry="2.5" transform="rotate(-8 122 84)" fill="#0e3626" />

      {/* ── FRONT FLIPPERS ── */}
      <path d="M230,87 Q220,60 228,42 Q235,30 250,33 Q257,42 253,62 Q247,78 238,88Z" fill="#154D38" />
      <path d="M230,123 Q220,150 228,168 Q235,180 250,177 Q257,168 253,148 Q247,132 238,122Z" fill="#154D38" />

      {/* ── REAR FLIPPERS ── */}
      <path d="M378,90 Q372,68 380,54 Q388,44 400,49 Q405,58 400,74 Q393,86 384,91Z" fill="#154D38" />
      <path d="M378,120 Q372,142 380,156 Q388,166 400,161 Q405,152 400,136 Q393,124 384,119Z" fill="#154D38" />

      {/* ── BELLY LIGHTER AREA ── */}
      <ellipse cx="278" cy="108" rx="135" ry="28" fill="#2E8C62" opacity="0.28" />

      {/* ── SCALE PATTERN ── */}
      <path d="M188,80 Q210,76 232,79" stroke="#0e3626" strokeWidth="1.5" fill="none" opacity="0.5" />
      <path d="M188,130 Q210,134 232,131" stroke="#0e3626" strokeWidth="1.5" fill="none" opacity="0.5" />
      <path d="M232,74 Q262,69 292,73" stroke="#0e3626" strokeWidth="1.5" fill="none" opacity="0.4" />
      <path d="M232,136 Q262,141 292,137" stroke="#0e3626" strokeWidth="1.5" fill="none" opacity="0.4" />
      <path d="M292,70 Q325,65 358,70" stroke="#0e3626" strokeWidth="1.2" fill="none" opacity="0.35" />
      <path d="M292,140 Q325,145 358,140" stroke="#0e3626" strokeWidth="1.2" fill="none" opacity="0.35" />

      {/* ── GLOW / BIOLUMINESCENCE ── */}
      <ellipse cx="152" cy="89" rx="16" ry="16" fill="none" stroke="rgba(46,200,120,0.25)" strokeWidth="6" />
    </svg>
  )
}

// ─── Glass Crack SVG ──────────────────────────────────────────────────────────

function GlassCrack() {
  // Impact point roughly left-center of screen
  const cx = 36, cy = 44
  return (
    <svg
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
    >
      <defs>
        <filter id="crackGlow">
          <feGaussianBlur in="SourceGraphic" stdDeviation="0.2" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>

      <g filter="url(#crackGlow)" stroke="rgba(210,238,255,0.9)" strokeWidth="0.28" fill="none" strokeLinecap="round">
        {/* Main radiating cracks */}
        <polyline points={`${cx},${cy} ${cx-4},${cy-14} ${cx-9},${cy-26} ${cx-6},${cy-38}`} />
        <polyline points={`${cx},${cy} ${cx+10},${cy-12} ${cx+20},${cy-22} ${cx+28},${cy-14}`} />
        <polyline points={`${cx},${cy} ${cx+18},${cy+2} ${cx+32},${cy+6} ${cx+44},${cy+2}`} />
        <polyline points={`${cx},${cy} ${cx+14},${cy+16} ${cx+24},${cy+28} ${cx+20},${cy+40}`} />
        <polyline points={`${cx},${cy} ${cx+4},${cy+22} ${cx+6},${cy+36} ${cx+2},${cy+48}`} />
        <polyline points={`${cx},${cy} ${cx-8},${cy+18} ${cx-18},${cy+30} ${cx-14},${cy+44}`} />
        <polyline points={`${cx},${cy} ${cx-18},${cy+8} ${cx-30},${cy+14} ${cx-42},${cy+10}`} />
        <polyline points={`${cx},${cy} ${cx-22},${cy-4} ${cx-36},${cy-8} ${cx-48},${cy-4}`} />
        <polyline points={`${cx},${cy} ${cx-12},${cy-8} ${cx-20},${cy-16} ${cx-16},${cy-28}`} />
        {/* Secondary branch cracks */}
        <polyline points={`${cx-4},${cy-14} ${cx-9},${cy-12} ${cx-13},${cy-18}`} strokeWidth="0.2" />
        <polyline points={`${cx+10},${cy-12} ${cx+14},${cy-8} ${cx+18},${cy-14}`} strokeWidth="0.2" />
        <polyline points={`${cx+18},${cy+2} ${cx+22},${cy-4} ${cx+28},${cy-2}`} strokeWidth="0.2" />
        <polyline points={`${cx+14},${cy+16} ${cx+20},${cy+12} ${cx+24},${cy+16}`} strokeWidth="0.2" />
        <polyline points={`${cx-8},${cy+18} ${cx-4},${cy+22} ${cx-10},${cy+26}`} strokeWidth="0.2" />
        <polyline points={`${cx-18},${cy+8} ${cx-16},${cy+14} ${cx-22},${cy+16}`} strokeWidth="0.2" />
        <polyline points={`${cx-12},${cy-8} ${cx-16},${cy-4} ${cx-22},${cy-8}`} strokeWidth="0.2" />
        {/* Concentric arc cracks near impact */}
        <path d={`M${cx-8},${cy-6} Q${cx},${cy-11} ${cx+8},${cy-5}`} strokeWidth="0.22" />
        <path d={`M${cx+6},${cy-5} Q${cx+11},${cy+2} ${cx+7},${cy+10}`} strokeWidth="0.22" />
        <path d={`M${cx+5},${cy+10} Q${cx},${cy+15} ${cx-7},${cy+9}`} strokeWidth="0.22" />
        <path d={`M${cx-7},${cy+8} Q${cx-12},${cy+1} ${cx-8},${cy-6}`} strokeWidth="0.22" />
        {/* Outer arc */}
        <path d={`M${cx-14},${cy-11} Q${cx},${cy-20} ${cx+14},${cy-9}`} strokeWidth="0.18" opacity="0.7" />
        <path d={`M${cx+12},${cy-9} Q${cx+20},${cy+4} ${cx+13},${cy+18}`} strokeWidth="0.18" opacity="0.7" />
        <path d={`M${cx+11},${cy+19} Q${cx},${cy+28} ${cx-13},${cy+17}`} strokeWidth="0.18" opacity="0.7" />
        <path d={`M${cx-13},${cy+16} Q${cx-22},${cy+3} ${cx-14},${cy-12}`} strokeWidth="0.18" opacity="0.7" />
      </g>

      {/* Impact center glow */}
      <circle cx={cx} cy={cy} r="1.8" fill="rgba(200,230,255,0.7)" />
      <circle cx={cx} cy={cy} r="4"   fill="none" stroke="rgba(200,230,255,0.4)" strokeWidth="0.25" />
      <circle cx={cx} cy={cy} r="7.5" fill="none" stroke="rgba(200,230,255,0.2)" strokeWidth="0.2" />

      {/* Semi-transparent shatter region */}
      <circle cx={cx} cy={cy} r="12" fill="rgba(255,255,255,0.04)" />
    </svg>
  )
}

// ─── Fish Data ────────────────────────────────────────────────────────────────

const FISH = [
  { id: 1,  y: '10%', size: 0.72, color: '#40EDD8', dur: 19, delay: 0,   dir: 1,  type: 'tropical' },
  { id: 2,  y: '28%', size: 1.05, color: '#00CBB8', dur: 27, delay: -8,  dir: -1, type: 'slim'     },
  { id: 3,  y: '50%', size: 0.55, color: '#1ADEC8', dur: 13, delay: -4,  dir: 1,  type: 'slim'     },
  { id: 4,  y: '68%', size: 0.82, color: '#FFAB40', dur: 22, delay: -14, dir: 1,  type: 'tropical' },
  { id: 5,  y: '18%', size: 1.2,  color: '#FF7B52', dur: 33, delay: -20, dir: -1, type: 'tropical' },
  { id: 6,  y: '42%', size: 0.6,  color: '#40EDD8', dur: 16, delay: -6,  dir: 1,  type: 'angel'    },
  { id: 7,  y: '78%', size: 0.9,  color: '#00CBB8', dur: 24, delay: -11, dir: -1, type: 'slim'     },
  { id: 8,  y: '60%', size: 0.65, color: '#1ADEC8', dur: 17, delay: -17, dir: 1,  type: 'tropical' },
  { id: 9,  y: '35%', size: 0.5,  color: '#FFD060', dur: 12, delay: -9,  dir: -1, type: 'angel'    },
  { id: 10, y: '86%', size: 1.0,  color: '#FF7B52', dur: 29, delay: -22, dir: 1,  type: 'slim'     },
]

// ─── Mosasaurus Phase Animations ─────────────────────────────────────────────

const MOSA_PHASE = {
  hidden:     { scale: 0.04, x: 700,   y: 30,  opacity: 0,    transition: { duration: 0.1 } },
  lurking:    { scale: 0.08, x: 480,   y: 15,  opacity: 0.7,  transition: { duration: 1.6, ease: 'easeInOut' } },
  charging:   { scale: 0.46, x: 180,   y: -8,  opacity: 1,    transition: { duration: 2.1, ease: [0.22, 1, 0.36, 1] } },
  impact:     { scale: 2.1,  x: -520,  y: 50,  opacity: 1,    transition: { duration: 0.52, ease: [0.12, 1, 0.20, 1] } },
  retreating: { scale: 0.04, x: 700,   y: 30,  opacity: 0,    transition: { duration: 2.8, ease: 'easeIn' } },
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function AquariumBackground({ onShake }) {
  const [mosaPhase, setMosaPhase] = useState('hidden')
  const [jawOpen,   setJawOpen]   = useState(false)
  const [crackVis,  setCrackVis]  = useState(false)
  const [flashing,  setFlashing]  = useState(false)
  const [shaking,   setShaking]   = useState(false)

  useEffect(() => {
    const runSequence = () => {
      setMosaPhase('lurking')

      const t1 = setTimeout(() => setMosaPhase('charging'),                         1600)
      const t2 = setTimeout(() => setJawOpen(true),                                 3500)
      const t3 = setTimeout(() => {
        setMosaPhase('impact')
        setCrackVis(true)
        setFlashing(true)
        setShaking(true)
        onShake?.()
      }, 4100)
      const t4 = setTimeout(() => setFlashing(false),                               4360)
      const t5 = setTimeout(() => setShaking(false),                                4700)
      const t6 = setTimeout(() => { setMosaPhase('retreating'); setJawOpen(false) }, 5000)
      const t7 = setTimeout(() => { setMosaPhase('hidden'); setCrackVis(false) },   8200)

      return [t1, t2, t3, t4, t5, t6, t7]
    }

    let timers = []
    const t0 = setTimeout(() => { timers = runSequence() }, 5500)
    const interval = setInterval(() => { timers = runSequence() }, 23000)

    return () => {
      clearTimeout(t0)
      clearInterval(interval)
      timers.forEach(clearTimeout)
    }
  }, [])

  return (
    <div
      style={{
        position: 'absolute', inset: 0, overflow: 'hidden', zIndex: 0, pointerEvents: 'none',
        animation: shaking ? 'aquaShake 0.55s ease-out' : 'none',
      }}
    >
      {/* ── FISH ── */}
      {FISH.map(fish => {
        const isRL = fish.dir === -1
        return (
          <div
            key={fish.id}
            style={{
              position: 'absolute',
              top: fish.y,
              left: 0,
              animationName: isRL ? 'swimRL' : 'swimLR',
              animationDuration: `${fish.dur}s`,
              animationDelay: `${fish.delay}s`,
              animationTimingFunction: 'linear',
              animationIterationCount: 'infinite',
              animationFillMode: 'both',
              opacity: 0.5 + fish.size * 0.28,
              filter: `drop-shadow(0 0 ${Math.round(5 * fish.size)}px ${fish.color}99)`,
            }}
          >
            {/* Inner div bobs vertically independent of horizontal swim */}
            <div style={{
              animationName: 'fishBob',
              animationDuration: `${fish.dur * 0.45}s`,
              animationDelay: `${fish.delay * 0.5}s`,
              animationTimingFunction: 'ease-in-out',
              animationIterationCount: 'infinite',
              animationDirection: fish.id % 2 === 0 ? 'alternate' : 'alternate-reverse',
              animationFillMode: 'both',
            }}>
              {fish.type === 'slim'    && <SlimFish    color={fish.color} scale={fish.size} flip={isRL} />}
              {fish.type === 'angel'   && <AngelFish   color={fish.color} scale={fish.size} flip={isRL} />}
              {fish.type === 'tropical'&& <TropicalFish color={fish.color} scale={fish.size} flip={isRL} />}
            </div>
          </div>
        )
      })}

      {/* ── MOSASAURUS ── */}
      <AnimatePresence>
        {mosaPhase !== 'hidden' && (
          <motion.div
            key="mosasaurus"
            initial={MOSA_PHASE.hidden}
            animate={MOSA_PHASE[mosaPhase]}
            style={{
              position: 'absolute',
              right: '2%',
              top: '50%',
              marginTop: -105,
              width: 700,
              height: 210,
              zIndex: mosaPhase === 'impact' ? 12 : 4,
              filter: mosaPhase === 'impact'
                ? 'drop-shadow(0 0 40px rgba(30,200,130,0.9)) drop-shadow(0 0 80px rgba(30,200,130,0.4))'
                : 'drop-shadow(0 0 10px rgba(30,180,100,0.35))',
              pointerEvents: 'none',
            }}
          >
            <MosasaurusSVG jawOpen={jawOpen} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── GLASS CRACK OVERLAY ── */}
      <AnimatePresence>
        {crackVis && (
          <motion.div
            key="crack"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1, transition: { duration: 0.18, ease: 'easeOut' } }}
            exit={{ opacity: 0, transition: { duration: 3.0, ease: 'easeIn' } }}
            style={{ position: 'absolute', inset: 0, zIndex: 20, pointerEvents: 'none' }}
          >
            <GlassCrack />
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── IMPACT FLASH ── */}
      {flashing && (
        <div style={{
          position: 'absolute', inset: 0, zIndex: 25, pointerEvents: 'none',
          background: 'radial-gradient(ellipse 60% 50% at 36% 44%, rgba(180,240,220,0.28) 0%, rgba(100,200,180,0.08) 50%, transparent 100%)',
          animation: 'impactFlash 0.28s ease-out forwards',
        }} />
      )}
    </div>
  )
}
