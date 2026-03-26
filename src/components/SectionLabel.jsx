import { motion } from 'framer-motion'

export default function SectionLabel({ label }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.5rem',
        marginBottom: '1rem',
      }}
    >
      <span style={{
        display: 'block',
        width: 24,
        height: 2,
        background: 'linear-gradient(90deg, #3B82F6, #22D3EE)',
        borderRadius: 1,
      }} />
      <span style={{
        fontSize: '0.75rem',
        fontWeight: 600,
        letterSpacing: '0.12em',
        textTransform: 'uppercase',
        color: '#60A5FA',
      }}>
        {label}
      </span>
    </motion.div>
  )
}
