import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import WaveDivider from '../components/WaveDivider'

const EXPERIENCES = [
  {
    id: 1,
    role: 'Mechanical Subteam Member',
    org: 'Biotron Design Team',
    orgSub: 'University of Waterloo',
    period: 'Sept 2025 – Present',
    location: 'Waterloo, ON',
    description:
      'Working on the mechanical subteam for Biotron, UW\'s biomedical engineering design team. Designing hip support structures for a lower-body exoskeleton in SolidWorks, components that need to support real human biomechanics and distribute load correctly. Iterating on designs with a multidisciplinary team alongside electrical and software subteams.',
    tags: ['SolidWorks', 'CAD', 'Biomechanics', 'Robotics'],
    accent: '#1ADEC8',
    icon: '⚙️',
  },
  {
    id: 2,
    role: 'Engineering Intern',
    org: 'STEP Robotics',
    orgSub: 'Shanghai, China',
    period: 'Jun – Aug 2023',
    location: 'Shanghai, China',
    description:
      'Interned at a robotics company at 15, working on real engineering problems alongside professional engineers. Created CAD models and technical drawings, built a version-control naming system for CAD files, and assisted with prototype testing, assembling components, running functional tests, and documenting results. Spotted an interference issue during motion testing and wrote a clear note that helped the team fix the CAD quickly.',
    tags: ['CAD', 'Robotics', 'Prototyping', 'Technical Documentation'],
    accent: '#FF7B52',
    icon: '🤖',
  },
  {
    id: 3,
    role: 'Golf Assistant Coach',
    org: 'Richmond Hill Golf Club',
    orgSub: 'Richmond Hill, ON',
    period: 'Jul 2022 – Aug 2023',
    location: 'Richmond Hill, ON',
    description:
      'Got into golf accidentally at 12, signed up for an intermediate camp thinking it was beginner. Didn\'t know what a driver was on day one. Stuck with it, fell in love with the sport, and got my handicap to ~3 at peak (sitting around 6 now). Built a strong relationship with my coach and eventually helped run the junior camps myself, working with athletes on fundamentals, planning practices, and adapting explanations to each student\'s level.',
    tags: ['Coaching', 'Communication', 'Leadership', 'Handicap ~3'],
    accent: '#FFAB40',
    icon: '⛳',
  },
]

export default function Experience() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const glowY = useTransform(scrollYProgress, [0, 1], ['8%', '-8%'])

  return (
    <section
      ref={ref}
      id="experience"
      style={{
        position: 'relative', overflow: 'hidden',
        background: 'linear-gradient(180deg, #030E26 0%, #020810 100%)',
        padding: '7rem 2rem 9rem',
      }}
    >
      <motion.div style={{ y: glowY, position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        <div style={{
          position: 'absolute', top: '15%', right: '-8%', width: 460, height: 460,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,123,82,0.06) 0%, rgba(0,203,184,0.05) 50%, transparent 70%)',
        }} />
        <div style={{
          position: 'absolute', bottom: '10%', left: '-5%', width: 360, height: 360,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,171,64,0.05) 0%, transparent 70%)',
        }} />
      </motion.div>

      <div style={{ maxWidth: 860, margin: '0 auto', position: 'relative', zIndex: 1 }}>

        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          style={{ marginBottom: '4rem' }}
        >
          <span className="section-label">Experience</span>
          <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 800, color: '#EAF9FF' }}>
            Where I've been.
          </h2>
          <p style={{ marginTop: '0.9rem', color: '#4a8aa0', fontSize: '1rem', maxWidth: 500 }}>
            A mix of engineering, robotics, and teaching, all things that taught me more than I expected.
          </p>
        </motion.div>

        {/* Timeline */}
        <div style={{ position: 'relative', paddingLeft: '2.5rem' }}>

          {/* Animated vertical line */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: 'absolute', left: 0, top: '0.5rem', bottom: '0.5rem', width: 1,
              background: 'linear-gradient(180deg, #1ADEC8 0%, rgba(26,222,200,0.06) 100%)',
              transformOrigin: 'top',
            }}
          />

          {EXPERIENCES.map((exp, i) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: 50, scale: 0.96 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.7, delay: i * 0.14, ease: [0.22, 1, 0.36, 1] }}
              style={{
                position: 'relative',
                marginBottom: i < EXPERIENCES.length - 1 ? '2.75rem' : 0,
              }}
            >
              {/* Timeline dot */}
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', stiffness: 260, damping: 16, delay: i * 0.14 + 0.3 }}
                style={{
                  position: 'absolute', left: '-2.875rem', top: '2rem',
                  width: 12, height: 12, borderRadius: '50%',
                  background: exp.accent,
                  border: '2px solid #030E26',
                  boxShadow: `0 0 16px ${exp.accent}90`,
                }}
              />

              {/* Card */}
              <motion.div
                whileHover={{ y: -5, borderColor: `${exp.accent}45` }}
                style={{
                  padding: '2rem 2.25rem', borderRadius: '20px',
                  background: 'rgba(10,22,50,0.55)',
                  backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)',
                  border: '1px solid rgba(0,203,184,0.16)',
                  boxShadow: '0 6px 40px rgba(0,0,0,0.25)',
                  transition: 'border-color 0.3s, transform 0.3s',
                }}
              >
                {/* Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.2rem' }}>
                      <span style={{ fontSize: '1.15rem' }}>{exp.icon}</span>
                      <h3 style={{
                        fontSize: '1.1rem', fontWeight: 700, fontFamily: 'Syne, sans-serif',
                        color: '#cef7f0',
                      }}>
                        {exp.role}
                      </h3>
                    </div>
                    <p style={{ fontSize: '0.85rem', fontWeight: 600, color: exp.accent, marginBottom: '0.1rem' }}>
                      {exp.org}
                    </p>
                    <p style={{ fontSize: '0.78rem', color: '#356A80' }}>
                      {exp.period} · {exp.location}
                    </p>
                  </div>
                  {/* Wave/ocean depth indicator */}
                  <div style={{
                    padding: '0.2rem 0.7rem', borderRadius: '6px',
                    background: `${exp.accent}12`,
                    border: `1px solid ${exp.accent}30`,
                    fontSize: '0.7rem', color: exp.accent, opacity: 0.8,
                    fontWeight: 600, letterSpacing: '0.05em', whiteSpace: 'nowrap',
                  }}>
                    {i === 0 ? '↑ Current' : i === 1 ? '2023' : '2022–23'}
                  </div>
                </div>

                {/* Description */}
                <p style={{
                  fontSize: '0.9rem', color: '#4a8aa0', lineHeight: 1.82,
                  marginBottom: '1.4rem',
                }}>
                  {exp.description}
                </p>

                {/* Tags */}
                <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
                  {exp.tags.map(tag => (
                    <span key={tag} style={{
                      padding: '0.22rem 0.625rem', borderRadius: '5px',
                      background: `${exp.accent}10`,
                      border: `1px solid ${exp.accent}28`,
                      fontSize: '0.72rem', color: exp.accent, fontWeight: 500,
                    }}>
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0 }}>
        <WaveDivider fill="#020810" />
      </div>
    </section>
  )
}
