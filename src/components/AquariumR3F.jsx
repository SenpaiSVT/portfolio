import { useRef, useState, useEffect, useMemo, Suspense } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Sparkles, useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import { motion, AnimatePresence } from 'framer-motion'

// ─── Shared geometries ────────────────────────────────────────────────────────
const GEO = {
  sphere: new THREE.SphereGeometry(1, 10, 10),
}

// ─── Underwater lighting (fully static — no useFrame needed) ─────────────────
function UnderwaterLights() {
  return (
    <>
      <ambientLight intensity={0.90} color="#4898d8" />
      <pointLight position={[0, 10, -4]} color="#50ccff" intensity={3.8} distance={90} />
      <directionalLight position={[0, 18, 10]} intensity={2.8} color="#90d8ff" castShadow={false} />
    </>
  )
}

// ─── Mosasaurus GLTF model ────────────────────────────────────────────────────
const TAIL_BONES  = ['bip_tail_02','bip_tail_1_03','bip_tail_2_04','bip_tail_3_00',
                     'bip_tail_4_05','bip_tail_5_06','bip_tail_6_07','bip_tail_7_08',
                     'bip_tail_8_09','bip_tail_9_010']
const SPINE_BONES = ['bip_spine_0_019','bip_spine_1_020','bip_spine_2_021',
                     'bip_spine_3_023','bip_spine_4_024']
const NECK_BONES  = ['bip_neck_025','bip_neck_1_026','bip_neck_2_027']

// How fast the tail wags in each phase
const WAG = { patrol: 1.9, charging: 6.5, impact: 7.0 }

// Target positions for attack phases
const TARGETS = {
  lurking:    { x: 18,  y: -3,   z: -42, ls: 0.020 },  // far away, deep, barely visible
  charging:   { x: 0,   y:  0.5, z: -7,  ls: 0.060 },  // fast approach
  impact:     { x: 0,   y:  0.5, z:  0,  ls: 0.18  },  // right at the glass
  retreating: { x:-22,  y:  4,   z: -55, ls: 0.032 },  // fast escape, off-screen
}

// Target rotations (outer group y) for attack phases
// (inner MODEL_ROT_Y=-π/2 means: outer π/2 → head faces camera/+Z)
const ROT_TARGETS = {
  lurking:    Math.PI * 0.38,  // slightly angled — circling
  charging:   Math.PI / 2,     // head-on toward camera
  impact:     Math.PI / 2,     // still facing camera
  retreating: Math.PI * 1.1,   // turning away
}

// Body tilt (rotation.x) per phase — gives attack a dive/lunge feel
const TILT = {
  lurking:    0.08,
  charging:  -0.18,  // nose tilted slightly up — classic lunge
  impact:    -0.10,
  retreating: 0.12,
}

function MosasaurusModel({ phase, jawOpen }) {
  const groupRef = useRef()
  const { scene, nodes } = useGLTF('/models/mosasaurus.glb')

  const phaseRef   = useRef(phase)
  const jawOpenRef = useRef(jawOpen)
  useEffect(() => { phaseRef.current   = phase   }, [phase])
  useEffect(() => { jawOpenRef.current = jawOpen }, [jawOpen])

  const bones   = useRef({})
  // Pre-computed per-bone ratio arrays — avoids division every frame
  const ratios  = useRef({ spine: [], neck: [], tail: [] })

  useEffect(() => {
    const tail  = TAIL_BONES.map(n => nodes[n]).filter(Boolean)
    const spine = SPINE_BONES.map(n => nodes[n]).filter(Boolean)
    const neck  = NECK_BONES.map(n => nodes[n]).filter(Boolean)
    bones.current = { tail, spine, neck, jaw: nodes['bip_jaw_036'] || null }

    // Compute ratios once — reused every frame with no division
    const mkRatios = arr => arr.map((_, i) => i / Math.max(arr.length - 1, 1))
    ratios.current = { spine: mkRatios(spine), neck: mkRatios(neck), tail: mkRatios(tail) }

    scene.traverse(obj => {
      if (obj.isMesh && obj.material) {
        obj.material.roughness         = 0.58
        obj.material.metalness         = 0.18
        obj.material.envMapIntensity   = 2.0
        obj.material.emissive          = new THREE.Color('#1a4030')
        obj.material.emissiveIntensity = 0.60
        obj.material.needsUpdate = true
      }
    })
  }, [nodes, scene])

  useFrame(({ clock: { elapsedTime: t } }) => {
    const g = groupRef.current; if (!g) return
    const ph = phaseRef.current

    // ── Bone animation — Lighthill traveling wave (head → tail) ────────────
    // Correct fish locomotion: wave propagates TOWARD the tail.
    // Phase offset must be NEGATIVE for higher-index bones so each
    // segment lags behind the one ahead of it.
    const wagSpeed = WAG[ph] ?? WAG.patrol
    const tWag = t * wagSpeed

    // Use pre-computed ratio arrays — no division per frame
    const r = ratios.current

    bones.current.spine?.forEach((bone, i) => {
      const ratio = r.spine[i]
      bone.rotation.y = Math.sin(tWag * 0.75 - ratio * Math.PI * 0.9) * (0.028 + ratio * 0.055)
    })

    bones.current.neck?.forEach((bone, i) => {
      const ratio = r.neck[i]
      bone.rotation.y = Math.sin(tWag * 0.65 - ratio * Math.PI * 0.4) * (0.018 + ratio * 0.022)
    })

    bones.current.tail?.forEach((bone, i) => {
      const ratio = r.tail[i]
      bone.rotation.y = Math.sin(tWag - ratio * Math.PI * 1.6) * (0.06 + ratio * 0.42)
    })

    // Jaw: smooth open / close
    if (bones.current.jaw) {
      // More dramatic opening — 0.82 rad ≈ 47° — very realistic attack gape
      const targetRot = jawOpenRef.current ? 0.82 : 0
      bones.current.jaw.rotation.x = THREE.MathUtils.lerp(
        bones.current.jaw.rotation.x, targetRot, 0.10
      )
    }

    // ── Position & rotation ─────────────────────────────────────────────────
    if (ph === 'patrol') {
      const pt  = t * 0.13
      const tx  = Math.sin(pt) * 15
      const ty  = Math.sin(t * 0.34) * 1.8
      const tz  = -22 + Math.cos(pt * 0.58) * 7   // −15 … −29

      // Lateral body sway — perpendicular micro-oscillation that looks like
      // the whole body is snaking through water (1/4 cycle behind the tail wag)
      const sway = Math.sin(tWag - Math.PI * 0.5) * 0.18

      g.position.x = THREE.MathUtils.lerp(g.position.x, tx + sway, 0.018)
      g.position.y = THREE.MathUtils.lerp(g.position.y, ty, 0.012)
      g.position.z = THREE.MathUtils.lerp(g.position.z, tz, 0.018)

      // Face direction of travel
      const vx = Math.cos(pt)
      const targetRotY = vx >= 0 ? 0 : Math.PI
      let dy = targetRotY - g.rotation.y
      while (dy >  Math.PI) dy -= 2 * Math.PI
      while (dy < -Math.PI) dy += 2 * Math.PI
      g.rotation.y += dy * 0.025

      // Gentle banking into turns + body roll from tail wag
      const bankAngle = -dy * 0.18
      const wagRoll   = Math.sin(tWag) * 0.045
      g.rotation.z = THREE.MathUtils.lerp(g.rotation.z, bankAngle + wagRoll, 0.06)
      g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, Math.sin(t * 0.4) * 0.03, 0.05)

    } else {
      const tgt = TARGETS[ph] ?? TARGETS.lurking

      // Position
      const swimY = tgt.y + (ph !== 'impact' ? Math.sin(t * 0.9) * 0.28 : 0)
      g.position.x = THREE.MathUtils.lerp(g.position.x, tgt.x, tgt.ls)
      g.position.y = THREE.MathUtils.lerp(g.position.y, swimY, tgt.ls * 0.55)
      g.position.z = THREE.MathUtils.lerp(g.position.z, tgt.z, tgt.ls)

      // Rotation Y — smoothly track target heading
      const targetRotY = ROT_TARGETS[ph] ?? Math.PI / 2
      let dy = targetRotY - g.rotation.y
      while (dy >  Math.PI) dy -= 2 * Math.PI
      while (dy < -Math.PI) dy += 2 * Math.PI
      const turnSpeed = ph === 'charging' ? 0.055 : 0.032
      g.rotation.y += dy * turnSpeed

      // Tilt X — gives a nose-up lunge during charge
      const targetTilt = TILT[ph] ?? 0
      g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, targetTilt, 0.06)

      g.rotation.z = Math.sin(t * 0.78) * (ph === 'charging' ? 0.02 : 0.04)
    }
  })

  const MODEL_SCALE = 0.62
  const MODEL_ROT_Y = -Math.PI / 2

  return (
    <group ref={groupRef} position={[12, 0, -22]}>
      {/* Two strong tracking fill lights */}
      <pointLight position={[0, 12, 8]} color="#70dcff" intensity={8.0} distance={42} />
      <pointLight position={[0, -4, 6]} color="#30a8ff" intensity={4.5} distance={30} />
      <group scale={MODEL_SCALE} rotation={[0, MODEL_ROT_Y, 0]}>
        <primitive object={scene} />
      </group>
    </group>
  )
}

// ─── Realistic Glass Crack ─────────────────────────────────────────────────────
function GlassCrack() {
  const cx = 38, cy = 42
  const pts = (...pairs) => pairs.map(([dx, dy]) => `${cx + dx},${cy + dy}`).join(' ')
  return (
    <svg
      style={{ position:'absolute', inset:0, width:'100%', height:'100%', pointerEvents:'none' }}
      viewBox="0 0 100 100" preserveAspectRatio="none"
    >
      <defs>
        <radialGradient id="shatter" cx="50%" cy="50%" r="50%">
          <stop offset="0%"   stopColor="rgba(200,230,255,0.55)" />
          <stop offset="35%"  stopColor="rgba(180,220,255,0.22)" />
          <stop offset="70%"  stopColor="rgba(160,210,255,0.07)" />
          <stop offset="100%" stopColor="rgba(140,200,255,0)"    />
        </radialGradient>
        <radialGradient id="glassTint" cx="38%" cy="42%" r="65%">
          <stop offset="0%"   stopColor="rgba(180,220,255,0.06)" />
          <stop offset="100%" stopColor="rgba(140,190,255,0.02)" />
        </radialGradient>
        <filter id="crackGlow">
          <feGaussianBlur stdDeviation="0.15" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <rect x="0" y="0" width="100" height="100" fill="url(#glassTint)" />
      <g filter="url(#crackGlow)" stroke="rgba(220,242,255,0.92)" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <polyline strokeWidth="0.38" points={pts([0,0],[-3,-8],[-7,-18],[-11,-30],[-9,-44])} />
        <polyline strokeWidth="0.22" points={pts([-7,-18],[-14,-22],[-22,-19])} />
        <polyline strokeWidth="0.18" points={pts([-11,-30],[-18,-36],[-26,-32],[-36,-38])} />
        <polyline strokeWidth="0.32" points={pts([0,0],[2,-10],[1,-22],[4,-36],[2,-50])} />
        <polyline strokeWidth="0.19" points={pts([1,-22],[8,-28],[14,-24])} />
        <polyline strokeWidth="0.36" points={pts([0,0],[6,-7],[14,-16],[22,-24],[32,-18],[44,-22])} />
        <polyline strokeWidth="0.20" points={pts([14,-16],[18,-24],[16,-34])} />
        <polyline strokeWidth="0.34" points={pts([0,0],[8,-2],[18,0],[30,-4],[44,-2],[60,-6])} />
        <polyline strokeWidth="0.20" points={pts([18,0],[22,-8],[28,-14])} />
        <polyline strokeWidth="0.34" points={pts([0,0],[8,6],[16,14],[24,24],[20,36],[24,50])} />
        <polyline strokeWidth="0.20" points={pts([16,14],[24,18],[32,14])} />
        <polyline strokeWidth="0.30" points={pts([0,0],[2,10],[4,22],[2,36],[6,50],[4,64])} />
        <polyline strokeWidth="0.18" points={pts([4,22],[12,26],[18,22])} />
        <polyline strokeWidth="0.32" points={pts([0,0],[-6,8],[-14,18],[-20,30],[-16,44],[-20,58])} />
        <polyline strokeWidth="0.19" points={pts([-14,18],[-22,22],[-30,18],[-42,22])} />
        <polyline strokeWidth="0.36" points={pts([0,0],[-10,2],[-22,4],[-36,0],[-52,4])} />
        <polyline strokeWidth="0.20" points={pts([-22,4],[-26,-6],[-32,-12])} />
      </g>
      <g stroke="rgba(210,238,255,0.55)" fill="none" strokeLinecap="round" strokeWidth="0.12">
        <polyline points={pts([-3,-12],[-6,-18],[-10,-14])} />
        <polyline points={pts([5,-8],[10,-12],[14,-8])} />
        <polyline points={pts([12,2],[16,8],[12,14])} />
        <polyline points={pts([-8,10],[-12,16],[-10,22])} />
        <polyline points={pts([2,-16],[6,-20],[4,-26])} />
        <polyline points={pts([-20,10],[-24,14],[-22,20])} />
      </g>
      <g stroke="rgba(200,235,255,0.28)" fill="none" strokeLinecap="round">
        <path strokeWidth="0.18" d={`M${cx-5},${cy-3} Q${cx-4},${cy-7} ${cx+1},${cy-6} Q${cx+5},${cy-5} ${cx+6},${cy-1} Q${cx+6},${cy+4} ${cx+2},${cy+6} Q${cx-2},${cy+6} ${cx-5},${cy+3} Q${cx-6},${cy} ${cx-5},${cy-3}`} />
        <path strokeWidth="0.14" d={`M${cx-10},${cy-6} Q${cx-8},${cy-12} ${cx},${cy-13} Q${cx+8},${cy-13} ${cx+11},${cy-6} Q${cx+13},${cy+1} ${cx+9},${cy+8} Q${cx+5},${cy+13} ${cx-2},${cy+13} Q${cx-9},${cy+12} ${cx-12},${cy+6} Q${cx-14},${cy} ${cx-10},${cy-6}`} />
        <path strokeWidth="0.11" d={`M${cx-18},${cy-10} Q${cx-14},${cy-20} ${cx-4},${cy-23} Q${cx+8},${cy-24} ${cx+18},${cy-15}`} />
        <path strokeWidth="0.11" d={`M${cx+20},${cy-8} Q${cx+24},${cy+4} ${cx+18},${cy+16} Q${cx+12},${cy+24} ${cx+2},${cy+24}`} />
        <path strokeWidth="0.11" d={`M${cx-4},${cy+24} Q${cx-14},${cy+22} ${cx-20},${cy+14} Q${cx-24},${cy+4} ${cx-20},${cy-6}`} />
      </g>
      <ellipse cx={cx} cy={cy} rx="7" ry="6.5" fill="url(#shatter)" />
      <circle cx={cx} cy={cy} r="1.4"  fill="rgba(225,245,255,0.88)" />
      <circle cx={cx} cy={cy} r="2.8"  fill="rgba(210,238,255,0.42)" stroke="rgba(220,242,255,0.55)" strokeWidth="0.20" />
      <circle cx={cx} cy={cy} r="5.0"  fill="none" stroke="rgba(200,235,255,0.32)" strokeWidth="0.18" />
      <circle cx={cx} cy={cy} r="7.5"  fill="none" stroke="rgba(190,228,255,0.18)" strokeWidth="0.15" />
      <circle cx={cx} cy={cy} r="11.5" fill="none" stroke="rgba(180,220,255,0.10)" strokeWidth="0.12" />
    </svg>
  )
}

// ─── Scene ────────────────────────────────────────────────────────────────────
function Scene({ phase, jawOpen }) {
  return (
    <>
      {/* Fog matches the bright warm blue background */}
      <fog attach="fog" color="#1280c0" near={52} far={120} />
      <UnderwaterLights />
      {/* Floating particles */}
      <Sparkles count={45} scale={[44, 22, 30]} position={[0, 0,-18]} size={2.4} speed={0.10} opacity={0.38} color="#80e0ff" />
      <Sparkles count={22} scale={[30, 14, 16]} position={[0, 2, -8]} size={1.1} speed={0.08} opacity={0.20} color="#c0f0ff" />
      <Suspense fallback={null}>
        <MosasaurusModel phase={phase} jawOpen={jawOpen} />
      </Suspense>
    </>
  )
}

useGLTF.preload('/models/mosasaurus.glb')

// ─── Attack sequence timing ───────────────────────────────────────────────────
// More cinematic: long lurk → fast charge → dramatic impact → escape
const ATTACK_TIMINGS = [
  [2200,  () => ({ phase: 'charging' })],
  [4100,  () => ({ jawOpen: true })],          // jaw starts opening as it closes in
  [5000,  () => ({ phase: 'impact', crack: true, flash: true, shake: true })],
  [5380,  () => ({ flash: false })],
  [5750,  () => ({ shake: false })],
  [6200,  () => ({ phase: 'retreating', jawOpen: false })],
  [10800, () => ({ phase: 'patrol', crack: false })],
]

// ─── Main export ──────────────────────────────────────────────────────────────
export default function AquariumR3F({ onShake }) {
  const [phase,    setPhase]    = useState('patrol')
  const [jawOpen,  setJawOpen]  = useState(false)
  const [crackVis, setCrackVis] = useState(false)
  const [flashing, setFlashing] = useState(false)
  const [shaking,  setShaking]  = useState(false)

  useEffect(() => {
    const run = () => {
      setPhase('lurking')
      const timers = ATTACK_TIMINGS.map(([delay, getState]) =>
        setTimeout(() => {
          const s = getState()
          if (s.phase    !== undefined) setPhase(s.phase)
          if (s.jawOpen  !== undefined) setJawOpen(s.jawOpen)
          if (s.crack    !== undefined) setCrackVis(s.crack)
          if (s.flash    !== undefined) setFlashing(s.flash)
          if (s.shake    !== undefined) {
            setShaking(s.shake)
            if (s.shake) onShake?.()
          }
        }, delay)
      )
      return timers
    }

    let timers = []
    const t0 = setTimeout(() => { timers = run() }, 6000)
    const iv  = setInterval(() => { timers = run() }, 32000)
    return () => { clearTimeout(t0); clearInterval(iv); timers.forEach(clearTimeout) }
  }, [])

  return (
    <div style={{
      position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none',
      animation: shaking ? 'aquaShake 0.55s ease-out' : 'none',
    }}>
      <Canvas
        camera={{ position: [0, 0, 12], fov: 75 }}
        gl={{ alpha: true, antialias: true }}
        style={{ position: 'absolute', inset: 0 }}
        dpr={[1, 1.2]}
        performance={{ min: 0.5 }}
      >
        <Scene phase={phase} jawOpen={jawOpen} />
      </Canvas>

      <AnimatePresence>
        {crackVis && (
          <motion.div key="crack"
            initial={{ opacity: 0, scale: 0.65 }}
            animate={{ opacity: 1, scale: 1, transition: { duration: 0.12 } }}
            exit={{ opacity: 0, transition: { duration: 3.5 } }}
            style={{ position: 'absolute', inset: 0, zIndex: 20, pointerEvents: 'none' }}
          >
            <GlassCrack />
          </motion.div>
        )}
      </AnimatePresence>

      {flashing && (
        <div style={{
          position: 'absolute', inset: 0, zIndex: 25, pointerEvents: 'none',
          background: 'radial-gradient(ellipse 70% 60% at 38% 42%, rgba(100,200,160,0.30) 0%, transparent 70%)',
          animation: 'impactFlash 0.32s ease-out forwards',
        }} />
      )}
    </div>
  )
}
