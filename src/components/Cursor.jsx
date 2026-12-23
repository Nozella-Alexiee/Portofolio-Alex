import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'

/* Kursor kontekstual: titik halus saat idle, membesar menampilkan label di atas elemen [data-cursor], dan meredup di atas tombol kecil. */
export default function Cursor() {
  const [fine] = useState(() => matchMedia('(hover: hover) and (pointer: fine)').matches)
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 520, damping: 40, mass: 0.5 })
  const sy = useSpring(y, { stiffness: 520, damping: 40, mass: 0.5 })
  const [label, setLabel] = useState(null)
  const [overBtn, setOverBtn] = useState(false)

  useEffect(() => {
    if (!fine) return
    const move = (e) => {
      x.set(e.clientX)
      y.set(e.clientY)
      const t = e.target.closest?.('[data-cursor]')
      setLabel(t ? t.dataset.cursor : null)
      setOverBtn(!t && !!e.target.closest?.('button, a, input'))
    }
    addEventListener('mousemove', move)
    return () => removeEventListener('mousemove', move)
  }, [fine, x, y])

  if (!fine) return null
  const big = label !== null
  const size = big ? (label ? 84 : 42) : overBtn ? 8 : 11

  return (
    <motion.div style={{ position: 'fixed', top: 0, left: 0, x: sx, y: sy, zIndex: 300, pointerEvents: 'none' }}>
      <motion.div
        className="cursor"
        style={{ position: 'absolute', margin: 0, left: 0, top: 0, translateX: '-50%', translateY: '-50%' }}
        animate={{ width: size, height: size, opacity: big ? 1 : overBtn ? 0.25 : 0.78 }}
        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
      >
        {label ? <span>{label}</span> : null}
      </motion.div>
    </motion.div>
  )
}
