import { useScroll, useSpring } from 'framer-motion'
import { motion } from 'framer-motion'
import Nav from './components/Nav'
import WaveIntro from './components/WaveIntro'
import DepthAtmosphere from './components/DepthAtmosphere'
import Hero from './sections/Hero'
import About from './sections/About'
import Projects from './sections/Projects'
import ArtGallery from './sections/ArtGallery'
import Experience from './sections/Experience'
import OceanFloor from './sections/OceanFloor'
import ScrollBubbles from './components/ScrollBubbles'

/**
 * WaveIntro is a z-index:9000 overlay that covers the site on load,
 * then slides away after ~3.3s, revealing the site behind it.
 * No state gymnastics needed — the site is always rendered.
 */
export default function App() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 })

  return (
    <>
      <ScrollBubbles />

      {/* Wave intro — covers the page, then exits */}
      <WaveIntro />

      {/* Scroll progress */}
      <motion.div
        style={{ scaleX, transformOrigin: '0%' }}
        className="scroll-progress"
      />

      {/* Site — always rendered, revealed when overlay exits */}
      {/* Scroll-depth atmosphere — fixed overlay, darkens as you descend */}
      <DepthAtmosphere />

      <Nav />
      <main>
        <Hero />
        <About />
        <Projects />
        <ArtGallery />
        <Experience />
        <OceanFloor />
      </main>

      <style>{`
        .scroll-progress {
          position: fixed; top: 0; left: 0; right: 0;
          height: 2px;
          background: linear-gradient(90deg, #0097A7, #26C6DA, #00E5FF);
          z-index: 9999;
          transform-origin: 0%;
        }
      `}</style>
    </>
  )
}
