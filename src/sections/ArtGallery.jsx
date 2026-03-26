import { useRef, useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react'
import WaveDivider from '../components/WaveDivider'

/* ─── Artwork data ──────────────────────────────────────────────────────────── */
const ARTWORKS = [
  {
    id: 1,
    title: 'Woebegoned',
    medium: 'Acrylic, mixed media, resin',
    year: '2024',
    wide: true,
    accent: '#4A90D9',
    thumbnail: '/images/art/woebegoned/thumb.jpg',
    description: `This work investigates the relationship between suffering, memory, and the instability of identity through a layered and fragmented visual language. The central figure is intentionally depicted in a paradoxical emotional state, simultaneously laughing and crying, to challenge the idea that emotions exist in isolation. Instead, the piece suggests that joy and pain are often intertwined, coexisting within the same moment and expression.

The figure's face and body are interrupted by organic, root-like structures that spread across her surface. These forms function as visual metaphors for trauma and grief, emphasizing how emotional pain embeds itself within the individual and becomes inseparable from their identity. Rather than existing as external forces, these elements grow internally, consuming and redefining the self.

The absence of paint across the figure reinforces a sense of emptiness and detachment. Identity is not presented as fully formed but instead as something unstable and continuously reshaped by lived experience. This is echoed in the colored dots dispersed across her body and eyes, representing memories that persist and accumulate over time. While these fragments suggest growth and individuality, they are gradually overtaken by darker, invasive elements, illustrating how pain can overshadow personal development.

Beneath the blue, water-like textures lie obscured words, symbolizing suppressed thoughts and experiences that remain present yet hidden. Their visibility only under specific lighting conditions reinforces the idea that internal struggles are not always immediately apparent, but require deeper attention to be understood.

In the lower right, a smaller figure is encased within thick layers of resin, accompanied by repeated inscriptions of "help." This element introduces a sense of confinement and emotional stagnation. The resin acts as both a preservative and a barrier, emphasizing the difficulty of reaching or alleviating internal suffering.

The separate "WHY" canvas disrupts the visual continuity of the piece, acting as an intrusive and unresolved question, an inquiry into the purpose and meaning of suffering that remains unanswered.`,
    process: [
      '/images/art/woebegoned/process-1.jpg',
      '/images/art/woebegoned/process-2.jpg',
      '/images/art/woebegoned/process-3.jpg',
      '/images/art/woebegoned/process-4.jpg',
      '/images/art/woebegoned/process-5.jpg',
      '/images/art/woebegoned/process-6.jpg',
      '/images/art/woebegoned/process-7.jpg',
    ],
  },
  {
    id: 2,
    title: 'Azure Gaze',
    medium: 'Acrylic on canvas',
    year: '2024',
    wide: false,
    accent: '#3A8FD8',
    thumbnail: '/images/art/azuregaze/thumb.jpg',
    description: `This piece examines perception as an emotionally saturated experience through the magnification of a single eye. By isolating this feature, the work removes broader context and instead focuses on the intensity of internal experience. The exaggerated blue iris serves as both a visual anchor and a symbolic representation of emotional depth, suggesting a state of heightened awareness where perception becomes overwhelming rather than passive.

The surrounding textures, tears, skin imperfections, and smudged pigment, introduce a tactile realism that contrasts with the almost surreal intensity of the eye itself. These elements emphasize vulnerability and the physical manifestation of emotional states, capturing a moment suspended between restraint and release. The tears appear heavy and unresolved, reinforcing a sense of tension rather than catharsis.

Through this contrast between hyperreal detail and emotional abstraction, the work suggests that perception is not neutral. Instead, it is shaped by internal states, where what is seen is inseparable from what is felt. The eye becomes both observer and subject, embodying the burden of experiencing the world without distance or detachment.`,
    process: [
      '/images/art/azuregaze/process-1.jpg',
      '/images/art/azuregaze/process-2.jpg',
    ],
  },
  {
    id: 3,
    title: 'Cognitive Dissonance',
    medium: 'Mixed media, acrylic, newspaper',
    year: '2024',
    wide: true,
    accent: '#C084FC',
    thumbnail: '/images/art/cognitivedissonance/thumb.jpg',
    description: `This work investigates the destabilization of identity through the lens of mental illness, utilizing a layered, mixed-media approach that merges figuration with abstraction. The central figure is deliberately fragmented and distorted, resisting traditional structure to reflect an internal state defined by inconsistency and disintegration. Facial features collapse into one another, and the open mouth suggests a silent expression of distress, emphasizing the difficulty of articulating internal experience.

The composition incorporates newspaper text referencing mental illness, which is embedded beneath layers of paint. This element introduces the influence of external narratives, how societal labels and definitions become internalized while remaining obscured and distorted. These underlying texts are partially visible, reinforcing the tension between what is externally defined and what is internally experienced.

The inclusion of a crown, referencing Basquiat's visual language, introduces a symbolic contradiction. Traditionally associated with power and identity, the crown here appears detached and unstable, suggesting the illusion of control or the pressure to maintain composure despite internal chaos.

Through aggressive color application, gestural mark-making, and layered textures, the work creates a sense of visual and emotional overload. This approach shifts the viewer's role from passive observer to active participant, confronting them with the disorientation and intensity of the subject's psychological state. The piece ultimately presents mental illness as a force that disrupts not only emotional stability but the very structure of identity and perception.`,
    process: [
      '/images/art/cognitivedissonance/process-1.jpg',
      '/images/art/cognitivedissonance/process-2.jpg',
    ],
  },
  {
    id: 4,
    title: 'Threshold',
    medium: 'Mixed media',
    year: '2025',
    wide: false,
    accent: '#F5C518',
    thumbnail: '/images/art/threshold/thumb.jpg',
    description: `This work investigates the human impulse to seek hope within conditions of confinement and uncertainty. The composition centers on a single hand, rendered in a fragile, almost sculptural form, reaching toward a concentrated source of light. By isolating this gesture, the piece shifts focus from outcome to intention, emphasizing the act of reaching as a meaningful expression of persistence.

The hand emerges through a torn circular opening, which functions as both a visual frame and a symbolic threshold. Its rough, uneven edges suggest rupture rather than design, implying that access to possibility is often forced rather than given. Beyond this boundary lies darkness, creating a stark contrast that reinforces the sense of isolation surrounding the figure.

The light, though intense and clearly defined, remains just beyond the hand's grasp. This deliberate gap introduces tension, positioning hope as something present yet unattainable in the moment. The work resists resolution, instead capturing a state of suspension where movement toward change is initiated but not completed.

Through minimal composition and controlled use of light, the piece conveys the fragility of hope and the quiet resilience required to pursue it. It reflects a condition in which transformation is possible, but never immediate, and where the act of reaching becomes an assertion of existence itself.`,
    process: [
      '/images/art/threshold/process-1.jpg',
      '/images/art/threshold/process-2.jpg',
    ],
  },
  { id: 5, title: "I'm cooking up something new...", medium: '', year: '', wide: false, accent: '#00CBB8', thumbnail: null, description: '', process: [] },
]

/* ─── Main section ──────────────────────────────────────────────────────────── */
export default function ArtGallery() {
  const ref = useRef(null)
  const [selected, setSelected] = useState(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const glowY  = useTransform(scrollYProgress, [0, 1], ['12%', '-12%'])
  const glowY2 = useTransform(scrollYProgress, [0, 1], ['-8%',   '8%'])

  // Trap scroll when modal open
  useEffect(() => {
    document.body.style.overflow = selected ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [selected])

  // Close on Escape
  useEffect(() => {
    const handler = e => { if (e.key === 'Escape') setSelected(null) }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  return (
    <section
      ref={ref}
      id="gallery"
      style={{
        position: 'relative', overflow: 'hidden',
        background: 'linear-gradient(180deg, #051840 0%, #030E26 100%)',
        padding: '7rem 2rem 6rem',
      }}
    >
      {/* Parallax glows */}
      <motion.div style={{ y: glowY, position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        <div style={{
          position: 'absolute', top: '10%', left: '-5%',
          width: 480, height: 480, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,171,64,0.07) 0%, transparent 70%)',
        }} />
      </motion.div>
      <motion.div style={{ y: glowY2, position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        <div style={{
          position: 'absolute', bottom: '5%', right: '-5%',
          width: 420, height: 420, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0,203,184,0.07) 0%, transparent 70%)',
        }} />
      </motion.div>

      <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          style={{ marginBottom: '3.5rem' }}
        >
          <span className="section-label">Art Gallery</span>
          <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 800, color: '#EAF9FF' }}>
            Things I've made.
          </h2>
          <p style={{ marginTop: '0.9rem', color: '#356A80', fontSize: '1rem', maxWidth: 500 }}>
            A window into the other side of my mind. Click any piece to explore its story and process.
          </p>
        </motion.div>

        {/* Gallery grid */}
        <div className="gallery-grid">
          {ARTWORKS.map((art, i) => (
            <GalleryCard
              key={art.id}
              art={art}
              index={i}
              onClick={() => art.thumbnail && setSelected(art)}
            />
          ))}
        </div>
      </div>

      {/* Wave into Experience */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0 }}>
        <WaveDivider fill="#030E26" flipX />
      </div>

      {/* Artwork detail modal */}
      <AnimatePresence>
        {selected && (
          <ArtworkModal art={selected} onClose={() => setSelected(null)} />
        )}
      </AnimatePresence>

      <style>{`
        .gallery-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1rem;
          grid-auto-rows: 280px;
        }
        .gallery-item-wide { grid-column: span 2; }
        @media (max-width: 900px) {
          .gallery-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 580px) {
          .gallery-grid { grid-template-columns: 1fr; grid-auto-rows: 220px; }
          .gallery-item-wide { grid-column: span 1; }
        }
      `}</style>
    </section>
  )
}

/* ─── Gallery card ──────────────────────────────────────────────────────────── */
function GalleryCard({ art, index, onClick }) {
  const [hovered, setHovered] = useState(false)
  const initRotate = art.wide ? 0 : (index % 2 === 0 ? -3 : 3)
  const hasImage = !!art.thumbnail

  return (
    <motion.div
      className={art.wide ? 'gallery-item-wide' : ''}
      initial={{ opacity: 0, scale: 0.9, rotate: initRotate, y: 24 }}
      whileInView={{ opacity: 1, scale: 1, rotate: 0, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.7, delay: (index % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={hasImage ? { y: -8, scale: 1.025 } : {}}
      onClick={onClick}
      style={{
        borderRadius: '16px', overflow: 'hidden',
        cursor: hasImage ? 'pointer' : 'default',
        position: 'relative',
        background: hasImage ? 'rgba(16,38,70,0.22)' : 'rgba(16,38,70,0.10)',
        backdropFilter: 'blur(22px)', WebkitBackdropFilter: 'blur(22px)',
        border: `1px solid ${hovered && hasImage ? `${art.accent}55` : 'rgba(0,203,184,0.14)'}`,
        boxShadow: hovered && hasImage ? `0 16px 48px ${art.accent}22` : '0 4px 20px rgba(0,0,0,0.2)',
        transition: 'border-color 0.3s, box-shadow 0.3s',
      }}
    >
      {/* Actual thumbnail image — no layoutId so the card always stays visible */}
      {hasImage ? (
        <img
          src={art.thumbnail}
          alt={art.title}
          style={{
            width: '100%', height: '100%',
            objectFit: 'cover', display: 'block',
          }}
        />
      ) : (
        /* Placeholder */
        <div style={{
          width: '100%', height: '100%',
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
          gap: '0.75rem',
        }}>
          <div style={{ fontSize: '1.6rem' }}>🎨</div>
          <div style={{ textAlign: 'center', fontSize: '0.85rem', color: '#40EDD8', opacity: 0.5, fontStyle: 'italic', padding: '0 1rem' }}>
            {art.title}
          </div>
        </div>
      )}

      {/* Hover overlay with title */}
      {hasImage && (
        <motion.div
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.22 }}
          style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(to top, rgba(2,12,30,0.88) 0%, rgba(2,12,30,0.3) 40%, transparent 70%)',
            display: 'flex', flexDirection: 'column',
            justifyContent: 'flex-end', padding: '1.4rem',
          }}
        >
          <div style={{ fontSize: '1.05rem', fontWeight: 700, color: '#EAF9FF', marginBottom: '0.3rem' }}>
            {art.title}
          </div>
          <div style={{ fontSize: '0.78rem', color: '#8BBFD0', marginBottom: '0.75rem' }}>
            {art.medium}{art.year ? ` · ${art.year}` : ''}
          </div>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
            fontSize: '0.78rem', color: art.accent, fontWeight: 600,
          }}>
            <ZoomIn size={13} /> View work
          </div>
        </motion.div>
      )}

      {/* Accent top line on hover */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 2,
        background: `linear-gradient(90deg, transparent, ${art.accent}, transparent)`,
        opacity: hovered && hasImage ? 1 : 0, transition: 'opacity 0.3s',
      }} />
    </motion.div>
  )
}

/* ─── Artwork detail modal ──────────────────────────────────────────────────── */
function ArtworkModal({ art, onClose }) {
  const [processIdx, setProcessIdx] = useState(0)
  const [zoomed, setZoomed] = useState(false)
  const hasProcess = art.process.length > 0

  const prev = useCallback(() => setProcessIdx(i => (i - 1 + art.process.length) % art.process.length), [art.process.length])
  const next = useCallback(() => setProcessIdx(i => (i + 1) % art.process.length), [art.process.length])

  // Arrow key navigation for process photos
  useEffect(() => {
    if (!hasProcess) return
    const handler = e => {
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [prev, next, hasProcess])

  return (
    <>
      {/* Backdrop */}
      <motion.div
        key="backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.28 }}
        onClick={onClose}
        style={{
          position: 'fixed', inset: 0, zIndex: 900,
          background: 'rgba(2, 8, 20, 0.88)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
        }}
      />

      {/* Modal panel */}
      <motion.div
        key="modal"
        initial={{ opacity: 0, scale: 0.94, y: 16 }}
        animate={{ opacity: 1, scale: 1,    y: 0  }}
        exit={{    opacity: 0, scale: 0.94, y: 16 }}
        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: 'fixed', inset: '3% 4%',
          zIndex: 901,
          background: 'linear-gradient(145deg, #081a38 0%, #030d20 100%)',
          border: `1px solid ${art.accent}44`,
          borderRadius: '20px',
          overflow: 'hidden',
          display: 'flex',
          boxShadow: `0 32px 100px rgba(0,0,0,0.7), 0 0 0 1px ${art.accent}22`,
        }}
      >
        {/* Left — artwork image (full artwork visible, no cropping) */}
        <div style={{
          width: '42%', minWidth: 280, flexShrink: 0,
          position: 'relative', overflow: 'hidden',
          background: '#020810',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <img
            src={art.thumbnail}
            alt={art.title}
            style={{
              width: '100%', height: '100%',
              objectFit: 'contain', display: 'block',
            }}
          />
          {/* Edge fade into the right panel */}
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(to right, transparent 75%, rgba(3,13,32,0.55) 100%)',
            pointerEvents: 'none',
          }} />
        </div>

        {/* Right — details panel */}
        <div style={{
          flex: 1, overflowY: 'auto', padding: '2.5rem 2.5rem 2.5rem 2rem',
          display: 'flex', flexDirection: 'column', gap: '0',
        }}>
          {/* Header row */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.6rem' }}>
            <div>
              <div style={{
                fontSize: '0.72rem', letterSpacing: '0.14em', textTransform: 'uppercase',
                color: art.accent, fontWeight: 700, marginBottom: '0.5rem',
              }}>
                Original Work
              </div>
              <h2 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', fontWeight: 800, color: '#EAF9FF', margin: 0, lineHeight: 1.1 }}>
                {art.title}
              </h2>
              <div style={{ fontSize: '0.85rem', color: '#5A8DA0', marginTop: '0.45rem' }}>
                {art.medium}{art.year ? ` · ${art.year}` : ''}
              </div>
            </div>
            <button
              onClick={onClose}
              style={{
                background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)',
                borderRadius: '10px', color: '#8BBFD0', cursor: 'pointer',
                width: 38, height: 38, display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0, marginLeft: '1rem',
                transition: 'background 0.2s',
              }}
            >
              <X size={18} />
            </button>
          </div>

          {/* Accent divider */}
          <div style={{ height: 1, background: `linear-gradient(90deg, ${art.accent}55, transparent)`, marginBottom: '1.6rem' }} />

          {/* Artist statement */}
          <div style={{ marginBottom: hasProcess ? '2rem' : 0 }}>
            <div style={{
              fontSize: '0.72rem', letterSpacing: '0.12em', textTransform: 'uppercase',
              color: art.accent, fontWeight: 700, marginBottom: '0.85rem',
            }}>
              Artist Statement
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {art.description.split('\n\n').map((para, i) => (
                <p key={i} style={{
                  fontSize: '0.875rem', lineHeight: 1.78, color: '#8BBFD0',
                  margin: 0,
                }}>
                  {para}
                </p>
              ))}
            </div>
          </div>

          {/* Process section */}
          {hasProcess && (
            <div>
              <div style={{ height: 1, background: 'rgba(255,255,255,0.06)', margin: '0.5rem 0 1.6rem' }} />
              <div style={{
                fontSize: '0.72rem', letterSpacing: '0.12em', textTransform: 'uppercase',
                color: art.accent, fontWeight: 700, marginBottom: '1rem',
              }}>
                Process: {processIdx + 1} / {art.process.length}
              </div>

              {/* Main process image */}
              <div style={{ position: 'relative', borderRadius: '12px', overflow: 'hidden', marginBottom: '0.75rem', aspectRatio: '4/3' }}>
                <AnimatePresence mode="wait">
                  <motion.img
                    key={processIdx}
                    src={art.process[processIdx]}
                    alt={`Process step ${processIdx + 1}`}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.22 }}
                    onClick={() => setZoomed(true)}
                    style={{
                      width: '100%', height: '100%', objectFit: 'cover',
                      cursor: 'zoom-in', display: 'block',
                    }}
                  />
                </AnimatePresence>

                {/* Prev / Next arrows */}
                {art.process.length > 1 && (
                  <>
                    <button onClick={prev} style={arrowBtn('left')}>
                      <ChevronLeft size={18} />
                    </button>
                    <button onClick={next} style={arrowBtn('right')}>
                      <ChevronRight size={18} />
                    </button>
                  </>
                )}
              </div>

              {/* Thumbnail strip */}
              {art.process.length > 1 && (
                <div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto', paddingBottom: '0.25rem' }}>
                  {art.process.map((src, i) => (
                    <img
                      key={i}
                      src={src}
                      alt={`Process ${i + 1}`}
                      onClick={() => setProcessIdx(i)}
                      style={{
                        width: 58, height: 58, objectFit: 'cover',
                        borderRadius: '8px', flexShrink: 0, cursor: 'pointer',
                        border: `2px solid ${i === processIdx ? art.accent : 'transparent'}`,
                        opacity: i === processIdx ? 1 : 0.5,
                        transition: 'opacity 0.2s, border-color 0.2s',
                      }}
                    />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </motion.div>

      {/* Full-screen zoom lightbox */}
      <AnimatePresence>
        {zoomed && (
          <motion.div
            key="zoom"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomed(false)}
            style={{
              position: 'fixed', inset: 0, zIndex: 950,
              background: 'rgba(0,0,0,0.95)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'zoom-out',
            }}
          >
            <motion.img
              src={art.process[processIdx]}
              alt="Zoomed"
              initial={{ scale: 0.85 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.85 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              style={{ maxWidth: '90vw', maxHeight: '90vh', objectFit: 'contain', borderRadius: '8px' }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

function arrowBtn(side) {
  return {
    position: 'absolute', top: '50%', transform: 'translateY(-50%)',
    [side]: '0.6rem',
    background: 'rgba(2,12,30,0.7)', border: '1px solid rgba(255,255,255,0.12)',
    borderRadius: '8px', color: '#EAF9FF', cursor: 'pointer',
    width: 34, height: 34, display: 'flex', alignItems: 'center', justifyContent: 'center',
    zIndex: 2,
  }
}
