import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useLang } from '../i18n'
import { VERSE_EDGES, VERSE_NODES } from '../data/verse'
import { Fade, Rise } from './Reveal'
import Certificates from './Certificates'

const CLUSTERS = [
  ['all', 'skills.all'],
  ['web', 'skills.web'],
  ['finance', 'skills.fin'],
  ['tools', 'skills.tools'],
  ['env', 'skills.env'],
]

const CLUSTER_COLOR = {
  web: '#66c5ff',
  finance: '#38d9a9',
  tools: '#ffc65c',
  env: '#b8dcff',
}

function rotate3D(x, y, z, rx, ry) {
  const cy = Math.cos(ry), sy = Math.sin(ry)
  const x1 = x * cy + z * sy
  const z1 = -x * sy + z * cy
  const cx = Math.cos(rx), sx = Math.sin(rx)
  const y2 = y * cx - z1 * sx
  const z2 = y * sx + z1 * cx
  return { x: x1, y: y2, z: z2 }
}

/* Child component agar RAF 3D selalu jalan setiap kali Orbit 3D ter-mount (aman dengan AnimatePresence mode="wait"). */
function VerseCanvas({ cluster, selectedId, simRef, onSelectNode, dragCursorLabel, hintText, resetText }) {
  const canvasRef = useRef(null)
  const wrapRef = useRef(null)
  const stateRef = useRef({ cluster, selectedId })
  stateRef.current = { cluster, selectedId }

  useEffect(() => {
    const canvas = canvasRef.current
    const wrap = wrapRef.current
    if (!canvas || !wrap) return
    const ctx = canvas.getContext('2d')

    const bgStars = Array.from({ length: 85 }, (_, i) => ({
      u: (((Math.sin(i * 127.1) * 43758.5453) % 1) + 1) % 1,
      v: (((Math.sin(i * 269.5) * 23421.631) % 1) + 1) % 1,
      r: i % 4 === 0 ? 1.5 : 0.85,
      ph: i * 0.9,
    }))

    let rafId
    const render = () => {
      const s = simRef.current
      const { cluster: curCluster, selectedId: curSel } = stateRef.current
      const rect = wrap.getBoundingClientRect()
      const W = Math.max(rect.width, 300)
      const H = Math.max(rect.height, 360)
      const dpr = Math.min(window.devicePixelRatio || 1, 2)

      if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) {
        canvas.width = Math.round(W * dpr)
        canvas.height = Math.round(H * dpr)
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, W, H)

      s.t += 0.016

      if (!s.dragging) {
        if (s.targetRy !== null && s.targetRx !== null) {
          let dRy = s.targetRy - s.ry
          while (dRy > Math.PI) dRy -= Math.PI * 2
          while (dRy < -Math.PI) dRy += Math.PI * 2
          const dRx = s.targetRx - s.rx
          s.ry += dRy * 0.085
          s.rx += dRx * 0.085
          if (Math.abs(dRy) < 0.008 && Math.abs(dRx) < 0.008) {
            s.targetRy = null
            s.targetRx = null
            s.vy = 0.0018
          }
        } else {
          s.ry += s.vy
          s.rx += s.vx
          s.vx *= 0.93
          s.vy = s.vy * 0.95 + 0.0021 * 0.05
          s.rx = Math.max(-1.15, Math.min(1.15, s.rx))
        }
      }

      const cx = W * 0.5
      const cy = H * 0.52
      const radius = Math.min(W, H) * 0.365 * s.zoom
      const fov = 3.2

      bgStars.forEach((st) => {
        ctx.fillStyle = '#d8ecff'
        ctx.globalAlpha = 0.12 + 0.14 * Math.sin(s.t * 1.6 + st.ph)
        ctx.beginPath()
        ctx.arc(st.u * W, st.v * H, st.r, 0, Math.PI * 2)
        ctx.fill()
      })
      ctx.globalAlpha = 1

      const coreGrad = ctx.createRadialGradient(cx, cy, 8, cx, cy, radius * 1.15)
      coreGrad.addColorStop(0, 'rgba(92, 193, 255, 0.16)')
      coreGrad.addColorStop(0.55, 'rgba(32, 128, 235, 0.06)')
      coreGrad.addColorStop(1, 'transparent')
      ctx.fillStyle = coreGrad
      ctx.beginPath()
      ctx.arc(cx, cy, radius * 1.15, 0, Math.PI * 2)
      ctx.fill()

      const drawRing = (tiltA, tiltB, alpha) => {
        ctx.beginPath()
        const steps = 72
        for (let i = 0; i <= steps; i++) {
          const a = (i / steps) * Math.PI * 2
          const px = Math.cos(a), py = Math.sin(a) * Math.sin(tiltA), pz = Math.sin(a) * Math.cos(tiltA)
          const r1 = rotate3D(px, py, pz, tiltB, 0)
          const p = rotate3D(r1.x, r1.y, r1.z, s.rx, s.ry)
          const persp = fov / (fov - p.z)
          const sx = cx + p.x * radius * persp
          const sy = cy + p.y * radius * persp
          if (i === 0) ctx.moveTo(sx, sy)
          else ctx.lineTo(sx, sy)
        }
        ctx.strokeStyle = `rgba(141, 211, 255, ${alpha})`
        ctx.lineWidth = 1
        ctx.stroke()
      }
      drawRing(0, 0, 0.14)
      drawRing(Math.PI / 2, 0.25, 0.09)
      drawRing(Math.PI / 3, -0.5, 0.08)

      const map = {}
      const projected = VERSE_NODES.map((n) => {
        const p = rotate3D(n.x, n.y, n.z, s.rx, s.ry)
        const persp = fov / (fov - p.z)
        const sx = cx + p.x * radius * persp
        const sy = cy + p.y * radius * persp
        const depth = (p.z + 1) / 2
        const item = { node: n, sx, sy, z: p.z, depth, persp }
        map[n.id] = item
        return item
      })
      s.projected = projected

      const activeId = s.hoverId || curSel
      const activeNode = VERSE_NODES.find((n) => n.id === activeId)
      const isMatch = (n) => curCluster === 'all' || n.cluster === curCluster

      VERSE_EDGES.forEach(([aId, bId], edgeIdx) => {
        const A = map[aId], B = map[bId]
        if (!A || !B) return
        const avgDepth = (A.depth + B.depth) * 0.5
        const bothMatch = isMatch(A.node) && isMatch(B.node)
        const isHot = activeNode && ((activeNode.id === aId && activeNode.links.includes(bId)) || (activeNode.id === bId && activeNode.links.includes(aId)))

        ctx.save()
        ctx.beginPath()
        ctx.moveTo(A.sx, A.sy)
        ctx.lineTo(B.sx, B.sy)
        if (isHot) {
          ctx.strokeStyle = '#66c5ff'
          ctx.lineWidth = 1.9
          ctx.globalAlpha = bothMatch ? 0.45 + avgDepth * 0.55 : 0.25
        } else {
          ctx.strokeStyle = 'rgba(180, 218, 255, 0.9)'
          ctx.lineWidth = 0.95
          ctx.globalAlpha = bothMatch ? 0.06 + avgDepth * 0.16 : 0.03
        }
        ctx.stroke()

        if (isHot && bothMatch) {
          const prog = (s.t * 0.55 + edgeIdx * 0.17) % 1
          const px = A.sx + (B.sx - A.sx) * prog
          const py = A.sy + (B.sy - A.sy) * prog
          ctx.fillStyle = '#b8e6ff'
          ctx.globalAlpha = 0.9
          ctx.beginPath()
          ctx.arc(px, py, 2.3, 0, Math.PI * 2)
          ctx.fill()
        }
        ctx.restore()
      })

      const sorted = projected.slice().sort((a, b) => a.z - b.z)
      sorted.forEach(({ node, sx, sy, depth, persp }) => {
        const match = isMatch(node)
        const isSel = node.id === curSel
        const isHov = node.id === s.hoverId
        const isConn = activeNode && activeNode.links.includes(node.id)
        const col = CLUSTER_COLOR[node.cluster] || '#66c5ff'

        const baseR = (4.8 + node.weight * 2.8) * (0.62 + depth * 0.52) * Math.min(persp, 1.35)
        const starR = isSel ? baseR * 1.38 : isHov ? baseR * 1.24 : baseR
        const alpha = !match ? 0.13 : isSel || isHov ? 1 : 0.34 + depth * 0.66

        ctx.save()
        ctx.globalAlpha = alpha

        if (match && (isSel || isHov || depth > 0.55)) {
          const g = ctx.createRadialGradient(sx, sy, 0.5, sx, sy, starR * (isSel ? 4.4 : 3))
          g.addColorStop(0, col)
          g.addColorStop(1, 'transparent')
          ctx.fillStyle = g
          ctx.globalAlpha = alpha * (isSel ? 0.52 : 0.24)
          ctx.beginPath()
          ctx.arc(sx, sy, starR * (isSel ? 4.4 : 3), 0, Math.PI * 2)
          ctx.fill()
          ctx.globalAlpha = alpha
        }

        if (isSel || (isHov && match)) {
          ctx.strokeStyle = '#ffffff'
          ctx.lineWidth = 1.2
          const fl = starR * 2.3
          ctx.beginPath()
          ctx.moveTo(sx - fl, sy); ctx.lineTo(sx + fl, sy)
          ctx.moveTo(sx, sy - fl); ctx.lineTo(sx, sy + fl)
          ctx.stroke()
        }

        ctx.fillStyle = isSel || isHov ? '#ffffff' : col
        ctx.beginPath()
        ctx.arc(sx, sy, starR, 0, Math.PI * 2)
        ctx.fill()

        if (isSel) {
          ctx.strokeStyle = col
          ctx.lineWidth = 1.8
          ctx.beginPath()
          ctx.arc(sx, sy, starR + 5.5, 0, Math.PI * 2)
          ctx.stroke()
        }

        const showLabel = isSel || isHov || isConn || (match && depth > 0.36)
        if (showLabel) {
          const fs = Math.round(11 + depth * 2.6 + (isSel ? 1.5 : 0))
          ctx.font = `${isSel || isHov ? 800 : 600} ${fs}px "Plus Jakarta Sans", system-ui, sans-serif`
          ctx.textAlign = 'center'
          ctx.fillStyle = isSel || isHov ? '#ffffff' : 'rgba(232, 243, 255, 0.92)'
          ctx.globalAlpha = isSel || isHov ? 1 : !match ? 0.14 : Math.max(0.28, (depth - 0.15) * 1.15)
          ctx.fillText(node.label, sx, sy + starR + fs + 4)
        }

        ctx.restore()
      })

      rafId = requestAnimationFrame(render)
    }

    rafId = requestAnimationFrame(render)
    return () => cancelAnimationFrame(rafId)
  }, [simRef])

  const hitTest = (clientX, clientY) => {
    const canvas = canvasRef.current
    if (!canvas) return null
    const r = canvas.getBoundingClientRect()
    const mx = clientX - r.left, my = clientY - r.top
    const list = simRef.current.projected.slice().sort((a, b) => b.z - a.z)
    for (const item of list) {
      if (Math.hypot(mx - item.sx, my - item.sy) < 26) return item.node.id
    }
    return null
  }

  const onPointerDown = (e) => {
    const s = simRef.current
    s.dragging = true
    s.moved = false
    s.targetRx = null
    s.targetRy = null
    s.lastX = e.clientX
    s.lastY = e.clientY
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const onPointerMove = (e) => {
    const s = simRef.current
    if (s.dragging) {
      const dx = e.clientX - s.lastX
      const dy = e.clientY - s.lastY
      if (Math.abs(dx) > 2 || Math.abs(dy) > 2) s.moved = true
      s.ry += dx * 0.0068
      s.rx = Math.max(-1.15, Math.min(1.15, s.rx + dy * 0.0062))
      s.vy = dx * 0.0055
      s.vx = dy * 0.0045
      s.lastX = e.clientX
      s.lastY = e.clientY
    } else {
      const hit = hitTest(e.clientX, e.clientY)
      s.hoverId = hit
      if (wrapRef.current) wrapRef.current.style.cursor = hit ? 'pointer' : 'grab'
    }
  }

  const onPointerUp = (e) => {
    const s = simRef.current
    if (!s.moved) {
      const hit = hitTest(e.clientX, e.clientY)
      if (hit) onSelectNode(hit)
    }
    s.dragging = false
  }

  return (
    <div
      className="verseCanvasWrap"
      ref={wrapRef}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerLeave={() => { simRef.current.hoverId = null }}
      data-cursor={dragCursorLabel}
    >
      <canvas ref={canvasRef} aria-label="Alexel-Verse 3D Constellation" />
      <div className="verseHint">
        <i aria-hidden="true" />
        <span>{hintText}</span>
      </div>
      <div className="verseZoom">
        <button type="button" aria-label="Zoom in" onClick={() => { simRef.current.zoom = Math.min(1.45, simRef.current.zoom + 0.14) }}>+</button>
        <button type="button" aria-label="Zoom out" onClick={() => { simRef.current.zoom = Math.max(0.72, simRef.current.zoom - 0.14) }}>−</button>
        <button type="button" onClick={() => { simRef.current.zoom = 1; simRef.current.rx = 0.24; simRef.current.ry = 0.35; simRef.current.targetRx = null; simRef.current.targetRy = null }}>
          {resetText}
        </button>
      </div>
    </div>
  )
}

export default function Skills({ onOpenProject }) {
  const { t, P, lang } = useLang()
  const [cluster, setCluster] = useState('all')
  const [view, setView] = useState('3d')
  const [selectedId, setSelectedId] = useState('react')

  const simRef = useRef({
    rx: 0.24,
    ry: 0.35,
    vx: 0,
    vy: 0.0024,
    zoom: 1,
    targetRx: null,
    targetRy: null,
    dragging: false,
    moved: false,
    lastX: 0,
    lastY: 0,
    hoverId: null,
    projected: [],
    t: 0,
  })

  const focusNode = (id) => {
    setSelectedId(id)
    const node = VERSE_NODES.find((n) => n.id === id)
    if (!node) return
    const targetRy = Math.atan2(-node.x, node.z)
    const horiz = Math.hypot(node.x, node.z)
    const targetRx = Math.atan2(node.y, horiz)
    simRef.current.targetRy = targetRy
    simRef.current.targetRx = Math.max(-1.05, Math.min(1.05, targetRx))
    simRef.current.vx = 0
    simRef.current.vy = 0
  }

  const selectedNode = useMemo(
    () => VERSE_NODES.find((n) => n.id === selectedId) || VERSE_NODES[0],
    [selectedId]
  )

  const linkedProjects = useMemo(
    () => selectedNode.projects.map((pid) => P.projects.find((p) => p.id === pid)).filter(Boolean),
    [selectedNode, P.projects]
  )

  const visibleNodes = useMemo(
    () => VERSE_NODES.filter((n) => cluster === 'all' || n.cluster === cluster),
    [cluster]
  )

  const clusterGroups = useMemo(() => ([
    { key: 'web', title: t('skills.web') },
    { key: 'finance', title: t('skills.fin') },
    { key: 'tools', title: t('skills.tools') },
    { key: 'env', title: t('skills.env') },
  ].filter((g) => cluster === 'all' || cluster === g.key)), [cluster, t])

  return (
    <section id="skills" className="sec wrap">
      <div className="verseHead">
        <div>
          <div className="verseTitleRow">
            <img src="/images/alexel-icon.png" alt="Alexel-Verse" className="verseLogo" />
            <Rise as="h2" className="h" style={{ fontSize: 'clamp(48px, 8.8vw, 142px)' }}>{t('skills.h')}</Rise>
          </div>
          <Fade as="p" className="verseSub">{t('skills.sub')}</Fade>
        </div>

        <Fade className="viewSwitch" role="group" aria-label="Alexel-Verse view">
          {[['3d', 'skills.view3d'], ['table', 'skills.viewTable']].map(([v, k]) => (
            <button key={v} className={view === v ? 'on' : ''} onClick={() => setView(v)}>
              {view === v && (
                <motion.span
                  layoutId="verseViewBg"
                  className="swBg"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                />
              )}
              <span>{t(k)}</span>
            </button>
          ))}
        </Fade>
      </div>

      <Fade className="verseControls">
        <div className="verseClusters">
          {CLUSTERS.map(([k, key]) => (
            <button
              key={k}
              className={'vPill' + (cluster === k ? ' on' : '')}
              onClick={() => setCluster(k)}
            >
              {t(key)}
            </button>
          ))}
        </div>
      </Fade>

      <AnimatePresence mode="wait">
        {view === '3d' ? (
          <motion.div
            key="v3d"
            className="verseStage"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <VerseCanvas
              cluster={cluster}
              selectedId={selectedId}
              simRef={simRef}
              onSelectNode={focusNode}
              dragCursorLabel={t('cur.drag')}
              hintText={t('skills.dragHint')}
              resetText={t('skills.reset')}
            />

            <aside className="versePanel" aria-live="polite">
              <div>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedNode.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <span className="vpTag">
                      <span style={{ width: 8, height: 8, borderRadius: '50%', background: CLUSTER_COLOR[selectedNode.cluster] }} />
                      {selectedNode.cluster} · {selectedNode.links.length} links
                    </span>
                    <h3 className="vpTitle">{selectedNode.label}</h3>
                    <p className="vpDesc">{lang === 'en' ? selectedNode.enDesc : selectedNode.idDesc}</p>

                    <div style={{ marginTop: 22 }}>
                      <p className="vpSecLabel">{t('skills.linked')}</p>
                      {linkedProjects.length > 0 ? (
                        <div className="vpProjs">
                          {linkedProjects.map((pr) => (
                            <button
                              key={pr.id}
                              className="vpProjBtn"
                              onClick={() => onOpenProject(pr.id)}
                            >
                              <span>{pr.name}</span>
                              <span aria-hidden="true">↗</span>
                            </button>
                          ))}
                        </div>
                      ) : (
                        <p className="vpDesc" style={{ marginTop: 0, fontSize: 13.5 }}>{t('skills.noProj')}</p>
                      )}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="vpQuick">
                {visibleNodes.slice(0, 10).map((n) => (
                  <button
                    key={n.id}
                    className={'vpChip' + (n.id === selectedNode.id ? ' on' : '')}
                    onClick={() => focusNode(n.id)}
                  >
                    {n.label}
                  </button>
                ))}
              </div>
            </aside>
          </motion.div>
        ) : (
          <motion.div
            key="vtable"
            className="verseOverview"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            {clusterGroups.map((g) => {
              const items = VERSE_NODES.filter((n) => n.cluster === g.key)
              return (
                <div className="voCard" key={g.key}>
                  <h3 className="h">{g.title}</h3>
                  <div className="voList">
                    {items.map((n) => (
                      <div className="voItem" key={n.id}>
                        <div>
                          <b>{n.label}</b>
                          <span>{lang === 'en' ? n.enDesc : n.idDesc}</span>
                        </div>
                        {n.projects.length > 0 && (
                          <div className="voLinks">
                            {n.projects.slice(0, 2).map((pid) => {
                              const pr = P.projects.find((p) => p.id === pid)
                              return pr ? (
                                <button key={pid} onClick={() => onOpenProject(pid)}>
                                  {pr.name} ↗
                                </button>
                              ) : null
                            })}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )
            })}
          </motion.div>
        )}
      </AnimatePresence>

      <Certificates />
    </section>
  )
}
