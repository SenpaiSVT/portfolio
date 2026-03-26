import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, MapPin, Clock, Send, Github, Linkedin, Twitter } from 'lucide-react'
import SectionLabel from '../components/SectionLabel'

const socials = [
  { icon: Github, label: 'GitHub', handle: '@chiang-dev', href: 'https://github.com' },
  { icon: Linkedin, label: 'LinkedIn', handle: 'in/chiang', href: 'https://linkedin.com' },
  { icon: Twitter, label: 'Twitter', handle: '@chiang_dev', href: 'https://twitter.com' },
]

const info = [
  { icon: Mail, label: 'Email', value: 'hello@chiang.dev' },
  { icon: MapPin, label: 'Location', value: 'San Francisco, CA' },
  { icon: Clock, label: 'Availability', value: 'Open to opportunities' },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | sent

  const handleSubmit = (e) => {
    e.preventDefault()
    setStatus('sending')
    setTimeout(() => setStatus('sent'), 1500)
  }

  const inputStyle = {
    width: '100%',
    padding: '0.875rem 1.125rem',
    borderRadius: '10px',
    background: 'rgba(15,23,42,0.8)',
    border: '1px solid rgba(59,130,246,0.15)',
    color: '#F8FAFC',
    fontSize: '0.9375rem',
    fontFamily: 'Inter, sans-serif',
    outline: 'none',
    transition: 'border-color 0.2s, box-shadow 0.2s',
  }

  return (
    <section id="contact" style={{ padding: '8rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <SectionLabel label="Contact" />
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, color: '#F8FAFC', marginBottom: '1rem' }}
        >
          Let's build something great
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          style={{ color: '#64748B', maxWidth: '440px', margin: '0 auto' }}
        >
          I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
        </motion.p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1.6fr',
        gap: '2.5rem',
        alignItems: 'start',
      }}>
        {/* Left: info */}
        <motion.div
          initial={{ opacity: 0, x: -32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
        >
          {/* Info items */}
          <div style={{
            padding: '2rem',
            borderRadius: '20px',
            background: 'rgba(15,23,42,0.7)',
            border: '1px solid rgba(59,130,246,0.1)',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.25rem',
          }}>
            {info.map(({ icon: Icon, label, value }) => (
              <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{
                  width: 40,
                  height: 40,
                  borderRadius: '10px',
                  background: 'rgba(59,130,246,0.1)',
                  border: '1px solid rgba(59,130,246,0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  <Icon size={16} style={{ color: '#60A5FA' }} />
                </div>
                <div>
                  <div style={{ fontSize: '0.75rem', color: '#475569', marginBottom: '0.1rem', fontWeight: 500 }}>{label}</div>
                  <div style={{ fontSize: '0.9rem', color: '#CBD5E1', fontWeight: 500 }}>{value}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Socials */}
          <div style={{
            padding: '1.75rem',
            borderRadius: '20px',
            background: 'rgba(15,23,42,0.7)',
            border: '1px solid rgba(59,130,246,0.1)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.875rem',
          }}>
            <p style={{ fontSize: '0.8rem', fontWeight: 600, color: '#475569', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '0.25rem' }}>
              Elsewhere
            </p>
            {socials.map(({ icon: Icon, label, handle, href }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ x: 4 }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  color: '#475569',
                  transition: 'color 0.2s',
                  fontSize: '0.9rem',
                }}
                onMouseEnter={(e) => e.currentTarget.style.color = '#60A5FA'}
                onMouseLeave={(e) => e.currentTarget.style.color = '#475569'}
              >
                <Icon size={16} />
                <span>{label}</span>
                <span style={{ marginLeft: 'auto', fontSize: '0.8rem', color: '#334155' }}>{handle}</span>
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Right: form */}
        <motion.div
          initial={{ opacity: 0, x: 32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          style={{
            padding: '2.5rem',
            borderRadius: '20px',
            background: 'rgba(15,23,42,0.7)',
            border: '1px solid rgba(59,130,246,0.12)',
            backdropFilter: 'blur(16px)',
          }}
        >
          {status === 'sent' ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              style={{ textAlign: 'center', padding: '3rem 0' }}
            >
              <div style={{
                width: 64,
                height: 64,
                borderRadius: '50%',
                background: 'rgba(34,197,94,0.1)',
                border: '1px solid rgba(34,197,94,0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1.5rem',
                fontSize: '1.75rem',
              }}>
                ✓
              </div>
              <h3 style={{ fontSize: '1.375rem', fontWeight: 700, color: '#F8FAFC', marginBottom: '0.75rem', fontFamily: 'Syne, sans-serif' }}>
                Message sent!
              </h3>
              <p style={{ color: '#64748B', marginBottom: '2rem' }}>
                Thanks for reaching out. I'll get back to you within 24 hours.
              </p>
              <button
                onClick={() => { setStatus('idle'); setForm({ name: '', email: '', message: '' }) }}
                style={{ color: '#60A5FA', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'Inter, sans-serif', fontSize: '0.9rem' }}
              >
                Send another message →
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 500, color: '#475569', marginBottom: '0.5rem', letterSpacing: '0.04em' }}>
                    NAME
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm(f => ({ ...f, name: e.target.value }))}
                    placeholder="Your name"
                    style={inputStyle}
                    onFocus={(e) => {
                      e.target.style.borderColor = 'rgba(59,130,246,0.45)'
                      e.target.style.boxShadow = '0 0 0 3px rgba(59,130,246,0.1)'
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = 'rgba(59,130,246,0.15)'
                      e.target.style.boxShadow = 'none'
                    }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 500, color: '#475569', marginBottom: '0.5rem', letterSpacing: '0.04em' }}>
                    EMAIL
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm(f => ({ ...f, email: e.target.value }))}
                    placeholder="your@email.com"
                    style={inputStyle}
                    onFocus={(e) => {
                      e.target.style.borderColor = 'rgba(59,130,246,0.45)'
                      e.target.style.boxShadow = '0 0 0 3px rgba(59,130,246,0.1)'
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = 'rgba(59,130,246,0.15)'
                      e.target.style.boxShadow = 'none'
                    }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 500, color: '#475569', marginBottom: '0.5rem', letterSpacing: '0.04em' }}>
                  MESSAGE
                </label>
                <textarea
                  required
                  rows={6}
                  value={form.message}
                  onChange={(e) => setForm(f => ({ ...f, message: e.target.value }))}
                  placeholder="Tell me about your project..."
                  style={{ ...inputStyle, resize: 'vertical', minHeight: '140px' }}
                  onFocus={(e) => {
                    e.target.style.borderColor = 'rgba(59,130,246,0.45)'
                    e.target.style.boxShadow = '0 0 0 3px rgba(59,130,246,0.1)'
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = 'rgba(59,130,246,0.15)'
                    e.target.style.boxShadow = 'none'
                  }}
                />
              </div>

              <motion.button
                type="submit"
                disabled={status === 'sending'}
                whileHover={{ scale: 1.02, boxShadow: '0 0 28px rgba(59,130,246,0.3)' }}
                whileTap={{ scale: 0.98 }}
                style={{
                  padding: '1rem',
                  borderRadius: '10px',
                  background: status === 'sending'
                    ? 'rgba(59,130,246,0.4)'
                    : 'linear-gradient(135deg, #3B82F6, #1D4ED8)',
                  border: 'none',
                  color: '#fff',
                  fontSize: '0.9375rem',
                  fontWeight: 600,
                  fontFamily: 'Inter, sans-serif',
                  cursor: status === 'sending' ? 'default' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem',
                  transition: 'background 0.3s',
                }}
              >
                {status === 'sending' ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                      style={{ width: 16, height: 16, borderRadius: '50%', border: '2px solid rgba(255,255,255,0.3)', borderTopColor: '#fff' }}
                    />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    Send Message
                  </>
                )}
              </motion.button>
            </form>
          )}
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #contact > div:last-child { grid-template-columns: 1fr !important; }
          #contact form > div:first-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
