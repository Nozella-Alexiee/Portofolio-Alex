import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, useSpring, useTransform } from 'motion/react'
import { useLang } from '../i18n'
import { hitungMajemuk } from '../data/porto'
import { Fade, Rise } from './Reveal'

const W = 680, H = 290, PAD_L = 12, PAD_R = 14, PAD_T = 22, PAD_B = 34
const PLOT_W = W - PAD_L - PAD_R
const PLOT_H = H - PAD_T - PAD_B

const PRESETS = [
  { key: 'sim.p1', modal: 1000000, setor: 200000, bunga: 6, tahun: 5 },
  { key: 'sim.p2', modal: 5000000, setor: 500000, bunga: 7, tahun: 10 },
  { key: 'sim.p3', modal: 10000000, setor: 1000000, bunga: 10, tahun: 20 },
]

export default function Simulation() {
  const { t, rp, lang } = useLang()
  const [v, setV] = useState({ modal: 5000000, setor: 500000, bunga: 7, tahun: 10 })
  const [hoverIdx, setHoverIdx] = useState(null)
  const svgRef = useRef(null)

  const R = useMemo(() => hitungMajemuk(v.modal, v.setor, v.bunga, v.tahun), [v])
  const rows = R.rows
  const max = Math.max(R.akhir * 1.08, 1)

  const gx = (i) => PAD_L + (i / Math.max(rows.length - 1, 1)) * PLOT_W
  const gy = (n) => PAD_T + PLOT_H - (n / max) * PLOT_H

  const line = 'M' + rows.map((p, i) => `${gx(i).toFixed(1)} ${gy(p.saldo).toFixed(1)}`).join(' L')
  const dep = 'M' + rows.map((p, i) => `${gx(i).toFixed(1)} ${gy(p.disetor).toFixed(1)}`).join(' L')
  const area = `${line} L${gx(rows.length - 1).toFixed(1)} ${(PAD_T + PLOT_H).toFixed(1)} L${PAD_L} ${(PAD_T + PLOT_H).toFixed(1)} Z`

  const spring = useSpring(R.akhir, { stiffness: 100, damping: 22 })
  useEffect(() => { spring.set(R.akhir) }, [R.akhir, spring])
  const txt = useTransform(spring, (n) => rp(n))

  const depPct = R.akhir > 0 ? Math.round((R.disetor / R.akhir) * 100) : 100
  const intPct = Math.max(0, 100 - depPct)
  const mult = R.disetor > 0 ? (R.akhir / R.disetor).toFixed(2) : '1.00'

  const tickStep = Math.max(1, Math.ceil(v.tahun / 5))
  const ticks = useMemo(() => {
    const out = []
    for (let y = 0; y <= v.tahun; y += tickStep) out.push(y)
    if (out[out.length - 1] !== v.tahun) out.push(v.tahun)
    return out
  }, [v.tahun, tickStep])

  const inspectAt = (clientX) => {
    const rect = svgRef.current?.getBoundingClientRect()
    if (!rect) return
    const relX = ((clientX - rect.left) / rect.width) * W
    const ratio = Math.max(0, Math.min(1, (relX - PAD_L) / PLOT_W))
    setHoverIdx(Math.round(ratio * (rows.length - 1)))
  }

  const activePt = hoverIdx !== null ? rows[Math.min(hoverIdx, rows.length - 1)] : null
  const activeX = activePt ? gx(Math.min(hoverIdx, rows.length - 1)) : 0
  const activeY = activePt ? gy(activePt.saldo) : 0

  const f = (k, label, min, max_, step, fmt) => (
    <label className="fld">
      <span className="fl">
        <span>{label}</span>
        <b>{fmt(v[k])}</b>
      </span>
      <input
        type="range"
        min={min}
        max={max_}
        step={step}
        value={v[k]}
        style={{ '--p': ((v[k] - min) / (max_ - min)) * 100 + '%' }}
        onChange={(e) => { setV({ ...v, [k]: +e.target.value }); setHoverIdx(null) }}
      />
    </label>
  )

  const yrs = (n) => `${n} ${n === 1 ? t('sim.year') : t('sim.years')}`

  return (
    <section id="sim" className="sec wrap">
      <div className="secHead"><Rise as="h2" className="h">{t('sim.h')}</Rise></div>
      <Fade className="simCard">
        <div className="simIn">
          <h3 className="h">{t('sim.sub')}</h3>
          <div className="simPresets" role="group" aria-label={t('sim.presets')}>
            {PRESETS.map((pr) => {
              const on = v.modal === pr.modal && v.setor === pr.setor && v.bunga === pr.bunga && v.tahun === pr.tahun
              return (
                <button
                  key={pr.key}
                  type="button"
                  className={on ? 'on' : ''}
                  onClick={() => { setV({ modal: pr.modal, setor: pr.setor, bunga: pr.bunga, tahun: pr.tahun }); setHoverIdx(null) }}
                >
                  {t(pr.key)}
                </button>
              )
            })}
          </div>
          {f('modal', t('sim.f1'), 0, 50000000, 500000, rp)}
          {f('setor', t('sim.f2'), 0, 5000000, 50000, rp)}
          {f('bunga', t('sim.f3'), 0, 20, 0.5, (n) => String(n).replace('.', lang === 'en' ? '.' : ',') + '%')}
          {f('tahun', t('sim.f4'), 1, 30, 1, yrs)}
          <p className="simNote">{t('sim.note')}</p>
        </div>

        <div className="simOut">
          <div>
            <div className="simTopRow">
              <p className="simLab">{t('sim.final')}</p>
              <span className="simMult">{mult}× {t('sim.mult')}</span>
            </div>
            <motion.p className="simBig">{txt}</motion.p>
            <div className="simTwo" style={{ marginTop: 14 }}>
              <span>
                <span><i className="d1" />{t('sim.dep')} ({depPct}%)</span>
                <b>{rp(R.disetor)}</b>
              </span>
              <span>
                <span><i className="d2" />{t('sim.int')} ({intPct}%)</span>
                <b>{rp(R.bunga)}</b>
              </span>
            </div>
            <div className="simRatio" style={{ marginTop: 14 }} aria-hidden="true">
              <div className="simRatioDep" style={{ width: depPct + '%' }} />
              <div className="simRatioInt" style={{ width: intPct + '%' }} />
            </div>
          </div>

          <div className="chartBox">
            <svg
              ref={svgRef}
              className="chart"
              viewBox={`0 0 ${W} ${H}`}
              role="img"
              aria-label={t('sim.final')}
              onMouseMove={(e) => inspectAt(e.clientX)}
              onTouchMove={(e) => e.touches[0] && inspectAt(e.touches[0].clientX)}
              onMouseLeave={() => setHoverIdx(null)}
            >
              <defs>
                <linearGradient id="simAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="currentColor" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="currentColor" stopOpacity="0.02" />
                </linearGradient>
              </defs>

              {[0, 1, 2, 3].map((step) => {
                const yy = PAD_T + (PLOT_H / 3) * step
                return (
                  <line
                    key={step}
                    x1={PAD_L}
                    y1={yy}
                    x2={W - PAD_R}
                    y2={yy}
                    stroke="currentColor"
                    strokeOpacity="0.16"
                    strokeDasharray="3 6"
                  />
                )
              })}

              <path d={area} fill="url(#simAreaGrad)" />
              <path d={dep} fill="none" stroke="currentColor" strokeOpacity="0.48" strokeWidth="2.4" strokeDasharray="4 7" strokeLinecap="round" />
              <path d={line} fill="none" stroke="currentColor" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />

              {ticks.map((yr) => (
                <text
                  key={yr}
                  x={gx(yr)}
                  y={H - 8}
                  textAnchor="middle"
                  fill="currentColor"
                  fillOpacity="0.65"
                  fontSize="12"
                  fontFamily="var(--fm)"
                  fontWeight="700"
                >
                  Y{yr}
                </text>
              ))}

              {activePt && (
                <>
                  <line
                    x1={activeX}
                    y1={PAD_T}
                    x2={activeX}
                    y2={PAD_T + PLOT_H}
                    stroke="currentColor"
                    strokeOpacity="0.5"
                    strokeDasharray="3 4"
                    strokeWidth="1.5"
                  />
                  <circle cx={activeX} cy={activeY} r="7" fill="currentColor" />
                  <circle cx={activeX} cy={activeY} r="3.2" fill="#ffffff" />
                </>
              )}
            </svg>

            {activePt && (
              <div
                className="simTip"
                style={activeX / W > 0.56 ? { right: 12 } : { left: 12 }}
              >
                <b>{t('sim.yearCap')} {activePt.y}</b>
                <div>{t('sim.final')}: {rp(activePt.saldo)}</div>
                <div>{t('sim.dep')}: {rp(activePt.disetor)}</div>
                <div>{t('sim.int')}: +{rp(activePt.bunga)}</div>
              </div>
            )}
          </div>
        </div>
      </Fade>
    </section>
  )
}
