import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import WaveDivider from '../components/WaveDivider'

const INTERESTS = [
  'Nanotechnology', 'Quantum Mechanics', 'Digital Art',
  'Entrepreneurship', 'Computational Design', 'Material Science',
]

const CARDS = [
  {
    icon: '⚗️',
    title: 'Engineering',
    body: '1A Nanotechnology Engineering at UWaterloo. Fascinated by quantum phenomena, nanofabrication, and the corners of physics where intuition breaks down.',
  },
  {
    icon: '🎨',
    title: 'Art & Design',
    body: 'Digital illustration, photography, visual experiments. I believe good design and good engineering share the same root: careful, patient observation.',
  },
  {
    icon: '💻',
    title: 'Technology',
    body: 'Building projects at the intersection of code and curiosity. Always learning something new, currently this portfolio website.',
  },
]

export default function About() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })

  // Background glow parallaxes upward slightly
  const glowY = useTransform(scrollYProgress, [0, 1], ['10%', '-10%'])

  return (
    <section
      ref={ref}
      id="about"
      style={{ position: 'relative', background: 'linear-gradient(180deg, #0D3D70 0%, #082D56 100%)', padding: '7rem 2rem 6rem', overflow: 'hidden' }}
    >
      {/* Floating warm glow — parallaxes on scroll */}
      <motion.div
        style={{ y: glowY, position: 'absolute', top: '20%', right: '-8%', pointerEvents: 'none', zIndex: 0 }}
      >
        <div style={{
          width: 440, height: 440, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,171,64,0.07) 0%, rgba(0,203,184,0.05) 50%, transparent 70%)',
        }} />
      </motion.div>

      <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative', zIndex: 1 }}>

        {/* Section header — slides in from left */}
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          style={{ marginBottom: '4rem' }}
        >
          <span className="section-label">About Me</span>
          <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 800, color: '#EAF9FF' }}>
            Hi, I'm Donnie.
          </h2>
        </motion.div>

        <div className="about-grid">

          {/* Left — text paragraphs stagger up */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-60px' }}
            variants={{ show: { transition: { staggerChildren: 0.14 } } }}
          >
            {[
              { text: "I'm a first-year Nanotechnology Engineering student at the University of Waterloo, trying to make sense of a world that doesn't behave the way it's supposed to. At the nanoscale, intuition breaks, electrons ignore expectations, and nothing is as simple as it looks, which is exactly what draws me in. I'm less interested in just understanding how things work, and more interested in figuring out what can be built from that understanding.", bright: true },
              { text: "I'm not the kind of person who can stick to just one thing. I grew up drawing since I was like three, so creativity has always been a huge part of how I think. At the same time, I've always been curious about how things actually work, not just using tech, but understanding what's going on underneath it. That's kind of what pulled me into nanotechnology in the first place. It's one of the few fields where you're forced to think differently, and I like that it challenges how you normally see the world.", bright: false },
              { text: "Outside of school, I'm either playing sports (golf, tennis, snowboarding, recently pickleball), gaming way more than I should, or working on random ideas that I think could turn into something bigger. I'm really interested in getting deeper into electronics, circuitry, and web development, not just learning them, but using them to actually build things. Long term, I want to go into entrepreneurship, so I'm always thinking about how skills connect and what I can create from them. I've also got six cats, which probably explains why I'm used to a bit of chaos.", bright: false },
            ].map(({ text, bright }, i) => (
              <motion.p
                key={i}
                variants={{
                  hidden: { opacity: 0, y: 36, x: -20 },
                  show:   { opacity: 1, y: 0,  x: 0, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } },
                }}
                style={{
                  fontSize: '1.05rem',
                  color: bright ? '#80F5E8' : '#5096AF',
                  lineHeight: 1.88, marginBottom: '1.5rem',
                }}
              >
                {text}
              </motion.p>
            ))}

            {/* Interest tags — pop in with spring stagger */}
            <motion.div
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07 } } }}
              style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}
            >
              {INTERESTS.map((tag) => (
                <motion.span
                  key={tag}
                  variants={{
                    hidden: { scale: 0.7, opacity: 0, y: 10 },
                    show:   { scale: 1,   opacity: 1, y: 0,
                      transition: { type: 'spring', stiffness: 200, damping: 14 } },
                  }}
                  style={{
                    padding: '0.35rem 0.9rem', borderRadius: '100px',
                    background: 'rgba(0,203,184,0.1)', border: '1px solid rgba(0,203,184,0.25)',
                    color: '#40EDD8', fontSize: '0.8rem', fontWeight: 500, letterSpacing: '0.02em',
                  }}
                >
                  {tag}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>

          {/* Right — cards slide in from right, staggered */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-60px' }}
            variants={{ show: { transition: { staggerChildren: 0.13 } } }}
            style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}
          >
            {CARDS.map(({ icon, title, body }) => (
              <motion.div
                key={title}
                variants={{
                  hidden: { opacity: 0, x: 55, scale: 0.96 },
                  show:   { opacity: 1, x: 0,  scale: 1,
                    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
                }}
                whileHover={{ y: -6, scale: 1.02, borderColor: 'rgba(0,236,218,0.45)' }}
                style={{
                  padding: '1.75rem', borderRadius: '18px',
                  background: 'rgba(16,38,70,0.28)',
                  backdropFilter: 'blur(22px)', WebkitBackdropFilter: 'blur(22px)',
                  border: '1px solid rgba(0,203,184,0.2)',
                  boxShadow: '0 8px 36px rgba(0,203,184,0.08)',
                  transition: 'border-color 0.3s, transform 0.3s',
                }}
              >
                <div style={{ fontSize: '1.5rem', marginBottom: '0.75rem', animation: 'floatY 4s ease-in-out infinite' }}>
                  {icon}
                </div>
                <h3 style={{
                  fontSize: '1rem', fontWeight: 700, fontFamily: 'Syne, sans-serif',
                  color: '#B8FAF3', marginBottom: '0.5rem',
                }}>
                  {title}
                </h3>
                <p style={{ fontSize: '0.9rem', color: '#356A80', lineHeight: 1.72 }}>{body}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0 }}>
        <WaveDivider fill="#082D56" flipX />
      </div>

      <style>{`
        .about-grid {
          display: grid; grid-template-columns: 1fr 1fr;
          gap: 4rem; align-items: start;
        }
        @media (max-width: 800px) { .about-grid { grid-template-columns: 1fr; gap: 3rem; } }
      `}</style>
    </section>
  )
}
