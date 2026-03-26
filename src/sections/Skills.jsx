import { motion } from 'framer-motion'
import SectionLabel from '../components/SectionLabel'

const categories = [
  {
    name: 'Frontend',
    skills: [
      { name: 'React / Next.js', level: 95 },
      { name: 'TypeScript', level: 92 },
      { name: 'CSS / Tailwind', level: 90 },
      { name: 'Framer Motion', level: 85 },
    ],
  },
  {
    name: 'Backend',
    skills: [
      { name: 'Node.js / Express', level: 90 },
      { name: 'PostgreSQL', level: 88 },
      { name: 'Redis', level: 80 },
      { name: 'REST / GraphQL', level: 87 },
    ],
  },
  {
    name: 'DevOps & Tools',
    skills: [
      { name: 'Docker / K8s', level: 78 },
      { name: 'AWS / GCP', level: 75 },
      { name: 'CI/CD Pipelines', level: 82 },
      { name: 'Git / GitHub', level: 95 },
    ],
  },
]

const techStack = [
  'React', 'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Redis',
  'Docker', 'AWS', 'Prisma', 'GraphQL', 'Tailwind', 'Framer Motion',
  'Rust', 'Go', 'MongoDB', 'Vercel',
]

function SkillBar({ name, level, delay }) {
  return (
    <div style={{ marginBottom: '1.25rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
        <span style={{ fontSize: '0.875rem', color: '#CBD5E1', fontWeight: 500 }}>{name}</span>
        <span style={{ fontSize: '0.8rem', color: '#475569' }}>{level}%</span>
      </div>
      <div style={{
        height: '4px',
        borderRadius: '2px',
        background: 'rgba(30,41,59,0.8)',
        overflow: 'hidden',
      }}>
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] }}
          style={{
            height: '100%',
            borderRadius: '2px',
            background: 'linear-gradient(90deg, #3B82F6, #22D3EE)',
          }}
        />
      </div>
    </div>
  )
}

export default function Skills() {
  return (
    <section id="skills" style={{
      padding: '8rem 2rem',
      background: 'linear-gradient(180deg, transparent 0%, rgba(15,23,42,0.6) 50%, transparent 100%)',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <SectionLabel label="Skills & Expertise" />
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, color: '#F8FAFC' }}
          >
            Technology I work with
          </motion.h2>
        </div>

        {/* Skill bars */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '2rem',
          marginBottom: '4rem',
        }}>
          {categories.map((cat, ci) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: ci * 0.12, ease: [0.22, 1, 0.36, 1] }}
              style={{
                padding: '2rem',
                borderRadius: '16px',
                background: 'rgba(15,23,42,0.7)',
                border: '1px solid rgba(59,130,246,0.1)',
                backdropFilter: 'blur(10px)',
              }}
            >
              <h3 style={{
                fontSize: '0.8rem',
                fontWeight: 600,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: '#60A5FA',
                marginBottom: '1.5rem',
                fontFamily: 'Inter, sans-serif',
              }}>
                {cat.name}
              </h3>
              {cat.skills.map((s, si) => (
                <SkillBar key={s.name} {...s} delay={ci * 0.1 + si * 0.08} />
              ))}
            </motion.div>
          ))}
        </div>

        {/* Tech tags marquee */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ overflow: 'hidden', position: 'relative' }}
        >
          <div style={{
            display: 'flex',
            gap: '0.75rem',
            flexWrap: 'wrap',
            justifyContent: 'center',
          }}>
            {techStack.map((tech, i) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.04 }}
                whileHover={{ scale: 1.08, borderColor: 'rgba(59,130,246,0.5)', color: '#93C5FD' }}
                style={{
                  padding: '0.5rem 1rem',
                  borderRadius: '8px',
                  background: 'rgba(30,41,59,0.6)',
                  border: '1px solid rgba(59,130,246,0.12)',
                  color: '#64748B',
                  fontSize: '0.875rem',
                  fontWeight: 500,
                  cursor: 'default',
                  transition: 'all 0.2s',
                }}
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          #skills .grid-3 { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
