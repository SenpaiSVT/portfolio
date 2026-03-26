import { motion } from 'framer-motion'
import { Github, Linkedin, Mail } from 'lucide-react'

const socials = [
  { icon: Github,   href: 'https://github.com/SenpaiSVT?tab=repositories', label: 'GitHub' },
  { icon: Linkedin, href: 'https://www.linkedin.com/in/donnie-chiang',      label: 'LinkedIn' },
  { icon: Mail,     href: 'mailto:d8chiang@gmail.com',                      label: 'Email' },
]

export default function Footer() {
  return (
    <footer style={{
      background: '#0C1A35',
      borderTop: '1px solid rgba(0,203,184,0.12)',
      padding: '2.5rem 2rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
      gap: '1rem',
    }}>
      <p style={{ fontSize: '0.875rem', color: '#285F72' }}>
        © 2025 Donnie Chiang. Crafted with curiosity.
      </p>

      <div style={{ display: 'flex', gap: '1rem' }}>
        {socials.map(({ icon: Icon, href, label }) => (
          <motion.a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            whileHover={{ y: -3, color: '#1ADEC8' }}
            style={{ color: '#356A80', transition: 'color 0.2s' }}
          >
            <Icon size={18} />
          </motion.a>
        ))}
      </div>
    </footer>
  )
}
