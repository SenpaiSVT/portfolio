import { useScroll, useTransform, motion } from 'framer-motion'

/**
 * Single fixed vignette that darkens edges as you scroll deeper.
 * One motion.div instead of three — 67% fewer scroll-driven paint ops.
 */
export default function DepthAtmosphere() {
  const { scrollYProgress } = useScroll()
  const vigOpacity = useTransform(scrollYProgress, [0, 0.08, 0.5, 1], [0, 0.10, 0.22, 0.35])

  return (
    <motion.div
      style={{
        position: 'fixed', inset: 0, zIndex: 8, pointerEvents: 'none',
        background: 'radial-gradient(ellipse 78% 78% at 50% 48%, transparent 20%, rgba(0,1,12,1) 100%)',
        opacity: vigOpacity,
      }}
    />
  )
}
