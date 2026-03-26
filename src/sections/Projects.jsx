import { useRef, useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, Github, ExternalLink } from 'lucide-react'
import WaveDivider from '../components/WaveDivider'

const PROJECTS = [
  {
    id: 1,
    title: 'LookAhead',
    subtitle: 'Peer Tutoring Platform',
    description:
      'A full-stack web platform connecting university students with peer tutors. Built entirely solo, database architecture to frontend UI. Features Supabase auth, real-time syncing, and a canvas-based physics animation where particles react to your cursor.',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Vercel'],
    period: 'Jan 2026 – Present',
    liveUrl: 'https://getlookahead.vercel.app',
    githubUrl: null,
    gradient: 'linear-gradient(135deg, rgba(0,168,150,0.22) 0%, rgba(8,45,86,0.94) 100%)',
    accent: '#00CBB8',
    status: 'Live',
    photos: ['/images/lookahead/lookahead-1.jpg'],
  },
  {
    id: 2,
    title: 'Triboelectric Nanogenerator',
    subtitle: 'Energy Harvesting Device',
    description:
      'Built a TENG for my first-year engineering design project, harvesting electrical energy from mechanical motion via electrostatic induction. Proposed and modelled a circular enclosure in SolidWorks, lined with wool and polyethylene. Measured ~3V output.',
    tags: ['SolidWorks', 'CAD', '3D Printing', 'Soldering'],
    period: 'Sept – Dec 2025',
    liveUrl: null,
    githubUrl: null,
    gradient: 'linear-gradient(135deg, rgba(255,123,82,0.20) 0%, rgba(8,45,86,0.94) 100%)',
    accent: '#FF7B52',
    status: 'Hardware',
    photos: [
      '/images/teng/teng-1.jpg',
      '/images/teng/teng-2.jpg',
      '/images/teng/teng-3.jpg',
      '/images/teng/teng-4.jpg',
    ],
  },
  {
    id: 3,
    title: 'Data Distribution Fitter',
    subtitle: 'Statistical Analysis Tool',
    description:
      'Interactive app for fitting probability distributions to data. Upload a CSV or type numbers, pick a distribution (Normal, Exponential, etc.), and SciPy finds the best-fit parameters. Includes manual tuning sliders, MSE/MAE error metrics, and a Neon Cyber theme.',
    tags: ['Python', 'Streamlit', 'SciPy', 'NumPy', 'Matplotlib'],
    period: 'Sept – Dec 2025',
    liveUrl: null,
    githubUrl: 'https://github.com/SenpaiSVT/distribution-fitter',
    gradient: 'linear-gradient(135deg, rgba(255,171,64,0.20) 0%, rgba(8,45,86,0.94) 100%)',
    accent: '#FFAB40',
    status: 'Analysis',
    photos: [
      '/images/distfit/distfit-1.jpg',
      '/images/distfit/distfit-2.jpg',
      '/images/distfit/distfit-3.jpg',
    ],
  },
  {
    id: 4,
    title: 'Zero Experience',
    subtitle: 'Entrepreneurship Program',
    description:
      'Structured program practising early-stage entrepreneurial thinking, identifying real problems, validating assumptions, and refining product concepts. Pushed me to consider user needs and market fit alongside the engineering.',
    tags: ['Entrepreneurship', 'Product Thinking', 'Teamwork'],
    period: 'Sept – Dec 2025',
    liveUrl: null,
    githubUrl: null,
    gradient: 'linear-gradient(135deg, rgba(26,222,200,0.20) 0%, rgba(8,45,86,0.94) 100%)',
    accent: '#1ADEC8',
    status: 'Program',
  },
]

export default function Projects() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], ['5%', '-5%'])

  return (
    <section
      ref={ref}
      id="projects"
      style={{
        position: 'relative', overflow: 'hidden',
        background: 'linear-gradient(180deg, #082D56 0%, #051840 100%)',
        padding: '7rem 2rem 6rem',
      }}
    >
      <motion.div style={{ y: bgY, position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        <div style={{
          position: 'absolute', bottom: '-10%', left: '30%', width: 500, height: 500,
          borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,171,64,0.06) 0%, transparent 70%)',
        }} />
        <div style={{
          position: 'absolute', top: '5%', right: '-5%', width: 380, height: 380,
          borderRadius: '50%', background: 'radial-gradient(circle, rgba(0,203,184,0.07) 0%, transparent 70%)',
        }} />
      </motion.div>

      <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          style={{ marginBottom: '3.5rem' }}
        >
          <span className="section-label">Projects</span>
          <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 800, color: '#EAF9FF' }}>
            Things I've built.
          </h2>
          <p style={{ marginTop: '0.9rem', color: '#4a8aa0', fontSize: '1rem', maxWidth: 520 }}>
            A growing collection of engineering experiments, software platforms, and things built out of curiosity.
          </p>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '1.4rem',
        }}>
          {PROJECTS.map((p, i) => <ProjectCard key={p.id} project={p} index={i} />)}
        </div>
      </div>

      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0 }}>
        <WaveDivider fill="#051840" />
      </div>
    </section>
  )
}

function PhotoStrip({ photos, accent }) {
  const [active, setActive] = useState(0)
  const [zoomed, setZoomed] = useState(false)

  // Auto-cycle every 3.5 s (pauses while zoomed)
  useEffect(() => {
    if (!photos?.length || zoomed) return
    const iv = setInterval(() => setActive(i => (i + 1) % photos.length), 3500)
    return () => clearInterval(iv)
  }, [photos?.length, zoomed])

  // Close on Escape
  useEffect(() => {
    if (!zoomed) return
    const onKey = e => { if (e.key === 'Escape') setZoomed(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [zoomed])

  if (!photos?.length) return null

  return (
    <div style={{ marginTop: '0.2rem' }}>
      {/* ── Main photo (click to zoom) ── */}
      <div
        onClick={() => setZoomed(true)}
        style={{
          borderRadius: '10px', overflow: 'hidden',
          border: `1px solid ${accent}40`,
          marginBottom: '0.45rem', height: 178,
          background: '#040f20', cursor: 'zoom-in',
          position: 'relative',
        }}
      >
        <img
          src={photos[active]}
          alt={`Project photo ${active + 1}`}
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'opacity 0.35s' }}
          onError={e => { e.currentTarget.style.opacity = '0' }}
        />
        {/* zoom hint */}
        <div style={{
          position: 'absolute', bottom: 7, right: 8,
          background: 'rgba(0,0,0,0.5)', borderRadius: 4,
          padding: '2px 6px', fontSize: '0.62rem', color: 'rgba(255,255,255,0.7)',
          backdropFilter: 'blur(4px)', pointerEvents: 'none',
        }}>
          click to zoom
        </div>
        {/* auto-cycle dots */}
        <div style={{
          position: 'absolute', bottom: 7, left: '50%', transform: 'translateX(-50%)',
          display: 'flex', gap: 4, pointerEvents: 'none',
        }}>
          {photos.map((_, i) => (
            <div key={i} style={{
              width: i === active ? 12 : 5, height: 5, borderRadius: 3,
              background: i === active ? accent : 'rgba(255,255,255,0.35)',
              transition: 'all 0.3s',
            }} />
          ))}
        </div>
      </div>

      {/* ── Thumbnail row ── */}
      <div style={{ display: 'flex', gap: '0.35rem' }}>
        {photos.map((src, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            style={{
              flex: 1, height: 46, borderRadius: '7px', overflow: 'hidden', padding: 0,
              border: `1.5px solid ${i === active ? accent + '90' : accent + '22'}`,
              cursor: 'pointer', background: '#040f20', outline: 'none',
              transition: 'border-color 0.25s, opacity 0.25s',
              opacity: i === active ? 1 : 0.55,
            }}
          >
            <img
              src={src} alt={`Thumb ${i + 1}`}
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', pointerEvents: 'none' }}
              onError={e => { e.currentTarget.parentElement.style.opacity = '0.15' }}
            />
          </button>
        ))}
      </div>

      {/* ── Lightbox (portalled to body) ── */}
      {zoomed && createPortal(
        <div
          onClick={() => setZoomed(false)}
          style={{
            position: 'fixed', inset: 0, zIndex: 9999,
            background: 'rgba(0,0,0,0.92)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            backdropFilter: 'blur(8px)',
            animation: 'fadeIn 0.18s ease-out',
          }}
        >
          {/* Prev / Next */}
          {photos.length > 1 && (
            <>
              <button
                onClick={e => { e.stopPropagation(); setActive(i => (i - 1 + photos.length) % photos.length) }}
                style={{
                  position: 'absolute', left: 24, top: '50%', transform: 'translateY(-50%)',
                  background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.2)',
                  color: '#fff', borderRadius: '50%', width: 44, height: 44,
                  fontSize: '1.2rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}
              >‹</button>
              <button
                onClick={e => { e.stopPropagation(); setActive(i => (i + 1) % photos.length) }}
                style={{
                  position: 'absolute', right: 24, top: '50%', transform: 'translateY(-50%)',
                  background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.2)',
                  color: '#fff', borderRadius: '50%', width: 44, height: 44,
                  fontSize: '1.2rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}
              >›</button>
            </>
          )}
          <img
            src={photos[active]}
            alt={`Photo ${active + 1}`}
            onClick={e => e.stopPropagation()}
            style={{
              maxWidth: '88vw', maxHeight: '88vh',
              objectFit: 'contain', borderRadius: 10,
              boxShadow: '0 24px 80px rgba(0,0,0,0.7)',
            }}
          />
          {/* Close button */}
          <button
            onClick={() => setZoomed(false)}
            style={{
              position: 'absolute', top: 20, right: 24,
              background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.2)',
              color: '#fff', borderRadius: '50%', width: 38, height: 38,
              fontSize: '1rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
          >✕</button>
          {/* Counter */}
          <div style={{
            position: 'absolute', bottom: 24, left: '50%', transform: 'translateX(-50%)',
            color: 'rgba(255,255,255,0.5)', fontSize: '0.8rem',
          }}>
            {active + 1} / {photos.length}
          </div>
        </div>,
        document.body
      )}
    </div>
  )
}

function ProjectCard({ project: p, index }) {
  const [hovered, setHovered] = useState(false)
  const fromX = index % 2 === 0 ? -50 : 50

  return (
    <motion.article
      initial={{ opacity: 0, x: fromX, y: 30, scale: 0.94 }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ y: -8, scale: 1.02 }}
      style={{
        borderRadius: '20px',
        background: p.gradient,
        backdropFilter: 'blur(22px)', WebkitBackdropFilter: 'blur(22px)',
        border: `1px solid ${hovered ? p.accent + '50' : 'rgba(0,203,184,0.14)'}`,
        padding: '1.875rem', position: 'relative', overflow: 'hidden',
        transition: 'border-color 0.3s',
        display: 'flex', flexDirection: 'column', gap: '0.9rem', minHeight: 270,
      }}
    >
      {/* Hover glow */}
      <motion.div
        animate={{ opacity: hovered ? 1 : 0, scale: hovered ? 1 : 0.7 }}
        transition={{ duration: 0.4 }}
        style={{
          position: 'absolute', top: -60, right: -60, width: 200, height: 200,
          borderRadius: '50%', pointerEvents: 'none',
          background: `radial-gradient(circle, ${p.accent}22 0%, transparent 70%)`,
        }}
      />

      {/* Status + period */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{
          padding: '0.22rem 0.65rem', borderRadius: '5px',
          background: `${p.accent}18`, border: `1px solid ${p.accent}45`,
          fontSize: '0.68rem', color: p.accent, letterSpacing: '0.07em',
          textTransform: 'uppercase', fontWeight: 600,
        }}>
          {p.status}
        </span>
        <span style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.28)', fontFamily: 'monospace' }}>
          {p.period}
        </span>
      </div>

      {/* Title + subtitle */}
      <div>
        <h3 style={{
          fontSize: '1.2rem', fontWeight: 700, fontFamily: 'Syne, sans-serif',
          color: '#cef7f0', marginBottom: '0.2rem', lineHeight: 1.2,
        }}>
          {p.title}
        </h3>
        <span style={{ fontSize: '0.78rem', color: p.accent, opacity: 0.8, fontWeight: 500 }}>
          {p.subtitle}
        </span>
      </div>

      {/* Description */}
      <p style={{ fontSize: '0.875rem', color: '#4a8aa0', lineHeight: 1.76, flex: p.photos ? 0 : 1 }}>
        {p.description}
      </p>

      {/* Photo gallery, only shown when photos are provided */}
      {p.photos && <PhotoStrip photos={p.photos} accent={p.accent} />}

      {/* Tech stack */}
      <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
        {p.tags.map(tag => (
          <span key={tag} style={{
            padding: '0.2rem 0.6rem', borderRadius: '4px',
            background: 'rgba(0,203,184,0.08)', border: '1px solid rgba(0,203,184,0.22)',
            fontSize: '0.72rem', color: '#40EDD8', fontWeight: 500,
          }}>
            {tag}
          </span>
        ))}
      </div>

      {/* Links */}
      <div style={{ display: 'flex', gap: '1.2rem', marginTop: '0.1rem' }}>
        {p.githubUrl && (
          <a href={p.githubUrl} target="_blank" rel="noopener noreferrer"
            style={{
              display: 'flex', alignItems: 'center', gap: '0.35rem',
              fontSize: '0.8rem', color: '#4a8aa0', fontWeight: 500,
              textDecoration: 'none', transition: 'color 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.color = p.accent}
            onMouseLeave={e => e.currentTarget.style.color = '#4a8aa0'}
          >
            <Github size={13} /> Source
          </a>
        )}
        {p.liveUrl && (
          <a href={p.liveUrl} target="_blank" rel="noopener noreferrer"
            style={{
              display: 'flex', alignItems: 'center', gap: '0.35rem',
              fontSize: '0.8rem', color: '#4a8aa0', fontWeight: 500,
              textDecoration: 'none', transition: 'color 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.color = p.accent}
            onMouseLeave={e => e.currentTarget.style.color = '#4a8aa0'}
          >
            <ExternalLink size={13} /> Live ↗
          </a>
        )}
        {!p.liveUrl && !p.githubUrl && (
          <span style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.15)' }}>No public link</span>
        )}
      </div>

      <motion.div
        animate={{ opacity: hovered ? 0.7 : 0, x: hovered ? 0 : 5, y: hovered ? 0 : -5 }}
        transition={{ duration: 0.25 }}
        style={{ position: 'absolute', bottom: '1.5rem', right: '1.5rem', color: p.accent }}
      >
        <ArrowUpRight size={20} />
      </motion.div>
    </motion.article>
  )
}
