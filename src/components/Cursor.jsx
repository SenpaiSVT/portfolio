import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function Cursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 })
  const [hovered, setHovered] = useState(false)
  const [isTouch, setIsTouch] = useState(false)

  useEffect(() => {
    if ('ontouchstart' in window) { setIsTouch(true); return }

    const move = (e) => setPos({ x: e.clientX, y: e.clientY })
    const over = (e) => {
      if (e.target.closest('a, button, [data-cursor]')) setHovered(true)
    }
    const out = () => setHovered(false)

    window.addEventListener('mousemove', move)
    window.addEventListener('mouseover', over)
    window.addEventListener('mouseout', out)
    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseover', over)
      window.removeEventListener('mouseout', out)
    }
  }, [])

  if (isTouch) return null

  return (
    <>
      {/* Dot */}
      <motion.div
        animate={{ x: pos.x - 4, y: pos.y - 4, scale: hovered ? 0 : 1 }}
        transition={{ type: 'spring', stiffness: 800, damping: 40 }}
        style={{
          position: 'fixed',
          width: 8,
          height: 8,
          borderRadius: '50%',
          background: '#3B82F6',
          pointerEvents: 'none',
          zIndex: 99999,
          mixBlendMode: 'difference',
        }}
      />
      {/* Ring */}
      <motion.div
        animate={{
          x: pos.x - 20,
          y: pos.y - 20,
          scale: hovered ? 1.8 : 1,
          opacity: hovered ? 0.5 : 0.3,
        }}
        transition={{ type: 'spring', stiffness: 200, damping: 25 }}
        style={{
          position: 'fixed',
          width: 40,
          height: 40,
          borderRadius: '50%',
          border: '1px solid #3B82F6',
          pointerEvents: 'none',
          zIndex: 99999,
        }}
      />
    </>
  )
}
