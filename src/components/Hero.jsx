import { useRef } from 'react'
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react'
import { useLang } from '../i18n'
import { goTo, useClock } from '../hooks'
import { Magnetic } from './Reveal'

const NAME = 'Alexander'.split('')

export default function Hero({ ready }) {
  const { t } = useLang()
  const ref = useRef(null)
  const time = useClock()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const nameY = useTransform(scrollYProgress, [0, 1], ['0%', '-24%'])
  const photoY = useTransform(scrollYProgress, [0, 1], ['0%', '14%'])
  const archY = useTransform(scrollYProgress, [0, 1], ['0%', '28%'])
  const auraY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])

  /* Subtle 3D mouse depth parallax on portrait + arch */
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const smx = useSpring(mx, { stiffness: 120, damping: 24 })
  const smy = useSpring(my, { stiffness: 120, damping: 24 })
  const photoX = useTransform(smx, [-1, 1], [-14, 14])
  const archX = useTransform(smx, [-1, 1], [10, -10])
  const photoTilt = useTransform(smy, [-1, 1], [-6, 6])

  const onMove = (e) => {
    const r = ref.current?.getBoundingClientRect()
    if (!r) return
    mx.set(((e.clientX - r.left) / r.width) * 2 - 1)
    my.set(((e.clientY - r.top) / r.height) * 2 - 1)
  }
  const onLeave = () => { mx.set(0); my.set(0) }

  const ease = [0.76, 0, 0.24, 1]

  return (
    <section id="top" className="hero" ref={ref} onMouseMove={onMove} onMouseLeave={onLeave}>
      <motion.div className="heroAura" style={{ y: auraY }} aria-hidden="true" />
      <motion.h1 className="name h" aria-label="Alexander" style={{ y: nameY }}>
        {NAME.map((c, i) => (
          <span className="ch" key={i} aria-hidden="true">
            <motion.span
              initial={{ y: '115%' }}
              animate={ready ? { y: 0 } : {}}
              transition={{ duration: 1.05, ease, delay: 0.2 + i * 0.045 }}
            >
              {c}
            </motion.span>
          </span>
        ))}
      </motion.h1>

      <div className="stage">
        <motion.div
          className="arch"
          style={{ y: archY, x: archX }}
          initial={{ scaleY: 0 }}
          animate={ready ? { scaleY: 1 } : {}}
          transition={{ duration: 1.2, ease, delay: 0.08 }}
        />
        <motion.div
          className="photo"
          style={{ y: photoY, x: photoX }}
          initial={{ opacity: 0, scale: 1.07 }}
          animate={ready ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1], delay: 0.48 }}
        >
          <motion.img
            style={{ y: photoTilt }}
            src="/images/alex-cutout.webp"
            alt={t('alt.photo')}
            width="1100"
            height="1057"
            fetchPriority="high"
          />
        </motion.div>

        <motion.button
          className="badge"
          onClick={() => goTo('about')}
          aria-label={t('hero.scroll')}
          initial={{ opacity: 0, scale: 0.55, rotate: -45 }}
          animate={ready ? { opacity: 1, scale: 1, rotate: 0 } : {}}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 1.0 }}
          data-cursor=""
        >
          <svg viewBox="0 0 200 200" className="spin" aria-hidden="true">
            <defs>
              <path id="circ" d="M100,100 m-76,0 a76,76 0 1,1 152,0 a76,76 0 1,1 -152,0" />
            </defs>
            <text>
              <textPath href="#circ" textLength="468" lengthAdjust="spacing">
                Web Developer • Finance • Alexel-Verse •
              </textPath>
            </text>
          </svg>
          <span className="dn" aria-hidden="true">↓</span>
        </motion.button>
      </div>

      <motion.div
        className="heroTxt"
        initial={{ opacity: 0, y: 30 }}
        animate={ready ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1], delay: 0.85 }}
      >
        <p className="heroKicker">
          <span className="dot" aria-hidden="true" />
          <span>{t('hero.nowV')}</span>
        </p>
        <p className="st">{t('hero.statement')}</p>
        <div className="ctas">
          <Magnetic strength={0.22}>
            <button className="btn" onClick={() => goTo('work')}>
              {t('hero.cta1')} <span className="arrow">↓</span>
            </button>
          </Magnetic>
          <Magnetic strength={0.22}>
            <button className="btn sky" onClick={() => goTo('skills')}>
              {t('hero.ctaVerse')} <span className="arrow">✦</span>
            </button>
          </Magnetic>
          <button className="btn soft" onClick={() => goTo('contact')}>
            {t('hero.cta2')}
          </button>
        </div>
        <p className="where">
          <span>{t('hero.whereV')}</span>
          <span className="clockPill">{time || '--:--:--'} WIB</span>
        </p>
      </motion.div>
    </section>
  )
}
