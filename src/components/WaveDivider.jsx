/**
 * WaveDivider — decorative SVG wave between sections.
 * @param {string}  fill    - fill color (matches the destination section's bg)
 * @param {boolean} flipX   - mirror horizontally for variety
 * @param {number}  height  - pixel height of the divider
 */
export default function WaveDivider({ fill = '#020C1A', flipX = false, height = 72 }) {
  const d = 'M0 40 C 240 5, 480 75, 720 40 C 960 5, 1200 75, 1440 40 L1440 80 L0 80 Z'

  return (
    <div style={{
      width: '100%',
      overflow: 'hidden',
      lineHeight: 0,
      transform: flipX ? 'scaleX(-1)' : 'none',
      height,
      display: 'block',
    }}>
      <svg
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        style={{ width: '100%', height: '100%', display: 'block' }}
        aria-hidden="true"
      >
        <path fill={fill} d={d} />
      </svg>
    </div>
  )
}
