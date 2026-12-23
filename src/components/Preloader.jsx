import { useEffect, useState } from 'react'
import { motion } from 'motion/react'

/* Preloader sinematik ~1.2s: nama terisi dengan aura cahaya lalu tirai melengkung naik. */
export default function Preloader({ onDone }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    let raf, t0
    const step = (t) => {
      if (!t0) t0 = t
      const k = Math.min((t - t0) / 1150, 1)
      setN(Math.round(100 * (1 - Math.pow(1 - k, 2.5))))
      if (k < 1) raf = requestAnimationFrame(step)
      else setTimeout(onDone, 180)
    }
    raf = requestAnimationFrame(step)
    const safety = setTimeout(onDone, 3600)
    return () => { cancelAnimationFrame(raf); clearTimeout(safety) }
  }, [onDone])
  return (
    <motion.div
      className="pre"
      initial={{ clipPath: 'inset(0% 0% 0% 0% round 0px)' }}
      exit={{ clipPath: 'inset(0% 0% 100% 0% round 0px 0px 88px 88px)' }}
      transition={{ duration: 0.95, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="preGlow" aria-hidden="true" />
      <div className="wm" aria-label="Alexander">
        <b>Alexander</b>
        <i style={{ clipPath: `inset(${100 - n}% 0 0 0)` }}>Alexander</i>
      </div>
      <span className="tag">Web Developer · Finance</span>
      <span className="pc">{String(n).padStart(2, '0')}%</span>
    </motion.div>
  )
}
