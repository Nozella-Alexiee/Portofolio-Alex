import { useMemo, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring } from 'motion/react'
import { useLang } from '../i18n'
import { Fade, Rise } from './Reveal'

const FILTERS = [['all', 'work.all'], ['open', 'work.open'], ['sig', 'work.sig'], ['sekolah', 'work.sekolah']]

export default function Work({ onOpenProject }) {
  const { t, P } = useLang()
  const [f, setF] = useState('all')
  const [view, setView] = useState('grid')
  const [hovered, setHovered] = useState(null)

  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const spx = useSpring(px, { stiffness: 260, damping: 28, mass: 0.45 })
  const spy = useSpring(py, { stiffness: 260, damping: 28, mass: 0.45 })

  const list = useMemo(() => P.projects.filter((p) => f === 'all' || p.group === f), [P, f])

  const onRowMove = (e) => {
    px.set(Math.min(e.clientX + 28, window.innerWidth - 360))
    py.set(Math.min(Math.max(e.clientY - 110, 84), window.innerHeight - 250))
  }

  return (
    <section id="work" className="sec wrap">
      <div className="secHead"><Rise as="h2" className="h">{t('work.h')}</Rise></div>

      <Fade className="workTopBar">
        <div className="filters">
          {FILTERS.map(([k, key]) => (
            <button key={k} className={'ul' + (f === k ? ' on' : '')} onClick={() => setF(k)}>
              {t(key)}
            </button>
          ))}
        </div>

        <div className="viewSwitch" role="group" aria-label="Work layout">
          {[['grid', 'work.grid'], ['list', 'work.list']].map(([v, key]) => (
            <button key={v} className={view === v ? 'on' : ''} onClick={() => { setView(v); setHovered(null) }}>
              {view === v && (
                <motion.span
                  layoutId="workViewBg"
                  className="swBg"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                />
              )}
              <span>{t(key)}</span>
            </button>
          ))}
        </div>
      </Fade>

      {f === 'sig' && <p className="sigNote">{t('work.sigNote')}</p>}

      {view === 'grid' ? (
        <div className="cards">
          <AnimatePresence mode="popLayout" initial={false}>
            {list.map((p, i) => (
              <motion.article
                key={p.id}
                layout
                className={'card' + (i === 0 && list.length > 1 ? ' wide' : '')}
                initial={{ opacity: 0, y: 44 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.78, ease: [0.16, 1, 0.3, 1], delay: i === 0 ? 0 : (i % 2) * 0.08 }}
              >
                <button className="cardBtn" onClick={() => onOpenProject(p.id)} data-cursor={t('cur.view')}>
                  <span className="cimg">
                    <span className="cimgInner">
                      <img src={'/images/' + p.shots[0][0]} alt={p.name} loading="lazy" />
                    </span>
                  </span>
                  <span className="cbody">
                    <span className="ctop">
                      <h3 className="h">{p.name}</h3>
                      <span className="cbadge">{p.badge}</span>
                    </span>
                    <span className="ctag">{p.tag}</span>
                    <span className="cstack">{p.stack.slice(0, 5).join(' · ')}</span>
                  </span>
                  <span className="cgo" aria-hidden="true">↗</span>
                </button>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      ) : (
        <div className="wList" onMouseLeave={() => setHovered(null)}>
          <AnimatePresence mode="popLayout" initial={false}>
            {list.map((p, i) => (
              <motion.button
                key={p.id}
                layout
                className="wRow"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: i * 0.03 }}
                onClick={() => { setHovered(null); onOpenProject(p.id) }}
                onMouseEnter={() => setHovered(p)}
                onMouseMove={onRowMove}
                data-cursor={t('cur.view')}
              >
                <span className="wRowNum">{String(i + 1).padStart(2, '0')}</span>
                <span>
                  <span className="wRowName">{p.name}</span>
                  <span className="wRowSub" style={{ display: 'block' }}>{p.tag}</span>
                </span>
                <span className="wRowMeta">
                  <span className="cbadge">{p.badge}</span>
                  <span className="cstack">{p.stack.slice(0, 4).join(' · ')}</span>
                </span>
                <span className="wRowArr" aria-hidden="true">↗</span>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      )}

      <AnimatePresence>
        {hovered && view === 'list' && (
          <motion.div
            className="hoverPreview"
            style={{ x: spx, y: spy }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.22 }}
          >
            <img src={'/images/' + hovered.shots[0][0]} alt="" />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
