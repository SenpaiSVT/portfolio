import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Github, Linkedin, Mail, Phone, X } from 'lucide-react'

const CONTACT_ITEMS = [
  { icon: Mail,     label: 'Email',    value: 'd8chiang@gmail.com',                          href: 'mailto:d8chiang@gmail.com' },
  { icon: Phone,    label: 'Phone',    value: '(647) 865-4399',                              href: 'tel:+16478654399' },
  { icon: Linkedin, label: 'LinkedIn', value: 'linkedin.com/in/donnie-chiang',               href: 'https://www.linkedin.com/in/donnie-chiang' },
  { icon: Github,   label: 'GitHub',   value: 'github.com/SenpaiSVT',                        href: 'https://github.com/SenpaiSVT?tab=repositories' },
]

const LINKS = ['About', 'Projects', 'Gallery', 'Experience']

export default function Nav() {
  const [scrolled, setScrolled]     = useState(false)
  const [open, setOpen]             = useState(false)
  const [active, setActive]         = useState('')
  const [contactOpen, setContactOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id) }),
      { rootMargin: '-40% 0px -55% 0px' }
    )
    LINKS.forEach((l) => {
      const el = document.getElementById(l.toLowerCase())
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
    setOpen(false)
  }

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: 'fixed', top: 0, left: 0, right: 0,
        zIndex: 1000, padding: '0 2rem', height: 68,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        background:    scrolled ? 'rgba(2,12,26,0.88)'   : 'transparent',
        backdropFilter:scrolled ? 'blur(20px)'            : 'none',
        borderBottom:  scrolled ? '1px solid rgba(0,188,212,0.1)' : '1px solid transparent',
        transition: 'background 0.4s, border-color 0.4s, backdrop-filter 0.4s',
      }}
    >
      {/* Logo */}
      <motion.button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.96 }}
        style={{
          fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '1.1rem',
          background: 'linear-gradient(135deg, #26C6DA, #00E5FF)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          letterSpacing: '-0.02em', border: 'none', cursor: 'pointer',
        }}
      >
        DC
      </motion.button>

      {/* Desktop nav */}
      <nav style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
        {LINKS.map((l) => (
          <NavLink
            key={l} label={l}
            active={active === l.toLowerCase()}
            onClick={() => scrollTo(l)}
          />
        ))}
        <motion.button
          onClick={() => setContactOpen(true)}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          style={{
            padding: '0.45rem 1.2rem', borderRadius: '8px',
            background: 'rgba(0,210,230,0.22)', border: '1.5px solid rgba(0,230,255,0.6)',
            color: '#ffffff', fontSize: '0.875rem', fontWeight: 600,
            cursor: 'pointer', transition: 'background 0.2s, border-color 0.2s, box-shadow 0.2s',
            boxShadow: '0 0 12px rgba(0,210,230,0.25)',
            textShadow: '0 0 8px rgba(0,230,255,0.5)',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(0,210,230,0.35)'
            e.currentTarget.style.borderColor = 'rgba(0,230,255,0.9)'
            e.currentTarget.style.boxShadow = '0 0 20px rgba(0,210,230,0.45)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'rgba(0,210,230,0.22)'
            e.currentTarget.style.borderColor = 'rgba(0,230,255,0.6)'
            e.currentTarget.style.boxShadow = '0 0 12px rgba(0,210,230,0.25)'
          }}
        >
          Say Hello
        </motion.button>
      </nav>

      {/* Mobile burger */}
      <button
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
        style={{
          display: 'none', flexDirection: 'column', gap: '5px',
          padding: '4px', background: 'none', border: 'none', cursor: 'pointer',
        }}
      >
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            animate={
              open
                ? i === 1 ? { opacity: 0 }
                  : i === 0 ? { rotate: 45, y: 7 }
                  : { rotate: -45, y: -7 }
                : { rotate: 0, y: 0, opacity: 1 }
            }
            style={{ display: 'block', width: 22, height: 2, background: '#6BA3B8', borderRadius: 2 }}
          />
        ))}
      </button>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            style={{
              position: 'absolute', top: '100%', left: 0, right: 0,
              background: 'rgba(2,12,26,0.97)', backdropFilter: 'blur(20px)',
              borderBottom: '1px solid rgba(0,188,212,0.1)',
              padding: '1.5rem 2rem', display: 'flex', flexDirection: 'column', gap: '1rem',
            }}
          >
            {LINKS.map((l) => (
              <button
                key={l} onClick={() => scrollTo(l)}
                style={{
                  textAlign: 'left', background: 'none', border: 'none', cursor: 'pointer',
                  color: active === l.toLowerCase() ? '#ffffff' : 'rgba(255,255,255,0.75)',
                  fontSize: '1.05rem', fontWeight: 500, fontFamily: 'Inter, sans-serif',
                }}
              >
                {l}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Contact popup */}
      <AnimatePresence>
        {contactOpen && (
          <>
            <motion.div
              key="contact-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setContactOpen(false)}
              style={{
                position: 'fixed', inset: 0, zIndex: 1100,
                background: 'rgba(2,8,20,0.6)',
                backdropFilter: 'blur(8px)',
              }}
            />
            <motion.div
              key="contact-popup"
              initial={{ opacity: 0, scale: 0.92, y: -8 }}
              animate={{ opacity: 1, scale: 1,    y: 0  }}
              exit={{    opacity: 0, scale: 0.92, y: -8 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              style={{
                position: 'fixed', top: 80, right: 24, zIndex: 1101,
                background: 'rgba(4,14,30,0.96)',
                border: '1px solid rgba(0,188,212,0.22)',
                borderRadius: '16px',
                padding: '1.5rem',
                minWidth: 280,
                boxShadow: '0 24px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(0,188,212,0.1)',
                backdropFilter: 'blur(20px)',
              }}
            >
              {/* Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.2rem' }}>
                <div>
                  <div style={{ fontSize: '0.68rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#4DD0E1', fontWeight: 700, marginBottom: '0.2rem' }}>
                    Get in touch
                  </div>
                  <div style={{ fontSize: '1rem', fontWeight: 700, color: '#EAF9FF', fontFamily: 'Syne, sans-serif' }}>
                    Donnie Chiang
                  </div>
                </div>
                <button
                  onClick={() => setContactOpen(false)}
                  style={{
                    background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '8px', color: '#4A7A8F', cursor: 'pointer',
                    width: 30, height: 30, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}
                >
                  <X size={14} />
                </button>
              </div>

              <div style={{ height: 1, background: 'linear-gradient(90deg, rgba(0,188,212,0.3), transparent)', marginBottom: '1.1rem' }} />

              {/* Contact items */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                {CONTACT_ITEMS.map(({ icon: Icon, label, value, href }) => (
                  <motion.a
                    key={label}
                    href={href}
                    target={href.startsWith('mailto') || href.startsWith('tel') ? '_self' : '_blank'}
                    rel="noopener noreferrer"
                    whileHover={{ x: 3, color: '#4DD0E1' }}
                    style={{
                      display: 'flex', alignItems: 'center', gap: '0.75rem',
                      padding: '0.65rem 0.85rem', borderRadius: '10px',
                      background: 'rgba(0,188,212,0.05)',
                      border: '1px solid rgba(0,188,212,0.1)',
                      textDecoration: 'none', color: '#8BBFD0',
                      transition: 'background 0.2s, border-color 0.2s',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'rgba(0,188,212,0.1)'
                      e.currentTarget.style.borderColor = 'rgba(0,188,212,0.25)'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'rgba(0,188,212,0.05)'
                      e.currentTarget.style.borderColor = 'rgba(0,188,212,0.1)'
                    }}
                  >
                    <div style={{
                      width: 32, height: 32, borderRadius: '8px',
                      background: 'rgba(0,188,212,0.1)', border: '1px solid rgba(0,188,212,0.2)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      flexShrink: 0, color: '#4DD0E1',
                    }}>
                      <Icon size={14} />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.68rem', color: '#356A80', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '0.1rem' }}>
                        {label}
                      </div>
                      <div style={{ fontSize: '0.82rem', fontWeight: 500 }}>
                        {value}
                      </div>
                    </div>
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          nav { display: none !important; }
          button[aria-label="Toggle menu"] { display: flex !important; }
        }
      `}</style>
    </motion.header>
  )
}

function NavLink({ label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        position: 'relative', background: 'none', border: 'none', cursor: 'pointer',
        color: active ? '#ffffff' : 'rgba(255,255,255,0.75)',
        fontSize: '0.875rem', fontWeight: 500, fontFamily: 'Inter, sans-serif',
        padding: '0.25rem 0', transition: 'color 0.2s',
      }}
      onMouseEnter={(e) => { if (!active) e.currentTarget.style.color = '#ffffff' }}
      onMouseLeave={(e) => { if (!active) e.currentTarget.style.color = 'rgba(255,255,255,0.75)' }}
    >
      {label}
      {active && (
        <motion.span
          layoutId="nav-indicator"
          style={{
            position: 'absolute', bottom: -2, left: 0, right: 0,
            height: 2, borderRadius: 1,
            background: 'linear-gradient(90deg, #00BCD4, #00E5FF)',
          }}
        />
      )}
    </button>
  )
}
