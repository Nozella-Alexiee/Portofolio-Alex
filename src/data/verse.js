/* Data 3D Orbital Alexel-Verse — skill, finance, tools, dan environment yang terhubung ke proyek nyata. */
const RAW_NODES = [
  { id: 'react', label: 'React 19', cluster: 'web', weight: 1.35,
    idDesc: 'Fondasi UI reaktif untuk desktop IDE, ekosistem sekolah SIG, dan web interaktif.',
    enDesc: 'Reactive UI foundation powering desktop IDE, SIG school apps, and interactive web.',
    projects: ['alexel', 'onesig', 'sigchat', 'siglearning', 'orvella'],
    links: ['ts', 'electron', 'vite', 'fastapi', 'cm6'] },
  { id: 'ts', label: 'TypeScript', cluster: 'web', weight: 1.25,
    idDesc: 'Type-safety penuh dari antarmuka, IPC Electron, sampai arsitektur ekosistem.',
    enDesc: 'End-to-end type safety across UI, Electron IPC, and multi-app architecture.',
    projects: ['alexel', 'onesig', 'sigchat', 'siglearning', 'orvella'],
    links: ['react', 'electron', 'node', 'vite'] },
  { id: 'electron', label: 'Electron', cluster: 'web', weight: 1.2,
    idDesc: 'Runtime desktop lintas platform (macOS, Windows, Linux) di balik Alexel Studio.',
    enDesc: 'Cross-platform desktop runtime (macOS, Windows, Linux) behind Alexel Studio.',
    projects: ['alexel'],
    links: ['react', 'ts', 'cm6', 'sqlite', 'alexel_ide'] },
  { id: 'cm6', label: 'CodeMirror 6', cluster: 'web', weight: 1.15,
    idDesc: 'Engine editor kode zero-lag dengan incremental compartments, merge diff & LSP.',
    enDesc: 'Zero-lag code editor engine with incremental compartments, merge diff & LSP.',
    projects: ['alexel', 'orvella'],
    links: ['electron', 'ts', 'react'] },
  { id: 'fastapi', label: 'FastAPI', cluster: 'web', weight: 1.18,
    idDesc: 'Backend Python super cepat untuk REST API, 11 peran oneSIG, WebSocket & sandbox.',
    enDesc: 'High-speed Python backend for REST APIs, 11-role auth, WebSocket & sandboxes.',
    projects: ['onesig', 'sigchat', 'orvella'],
    links: ['react', 'pg', 'docker'] },
  { id: 'pg', label: 'PostgreSQL', cluster: 'web', weight: 1.15,
    idDesc: 'Database relasional utama untuk buku induk sekolah, E2EE chat, dan LMS.',
    enDesc: 'Primary relational database for school records, E2EE chat, and learning apps.',
    projects: ['onesig', 'sigchat', 'siglearning', 'orvella'],
    links: ['fastapi', 'node', 'docker', 'sqlite'] },
  { id: 'php', label: 'PHP & Laravel', cluster: 'web', weight: 1.12,
    idDesc: 'Stack web tangguh untuk sistem absensi RS Semen Gresik dan E-Pilketos.',
    enDesc: 'Reliable web stack powering RS Semen Gresik attendance and E-Pilketos.',
    projects: ['epilketos', 'absensi'],
    links: ['mysql', 'htmlcss'] },
  { id: 'htmlcss', label: 'HTML & CSS', cluster: 'web', weight: 1.0,
    idDesc: 'Struktur semantik, animasi fluid, tipografi presisi, dan aksesibilitas WCAG AA.',
    enDesc: 'Semantic structure, fluid motion, crisp typography, and WCAG AA accessibility.',
    projects: ['alexel', 'onesig', 'epilketos', 'absensi'],
    links: ['react', 'php', 'vite'] },
  { id: 'node', label: 'Node.js & Express', cluster: 'web', weight: 1.0,
    idDesc: 'Backend JavaScript & tooling ekosistem untuk SIGlearning dan workflow build.',
    enDesc: 'Backend JavaScript & ecosystem tooling powering SIGlearning and builds.',
    projects: ['siglearning', 'alexel'],
    links: ['ts', 'pg'] },
  { id: 'vite', label: 'Vite & PWA', cluster: 'web', weight: 1.0,
    idDesc: 'Build kilat & Progressive Web App untuk HP siswa dan tablet kiosk pemilihan.',
    enDesc: 'Instant builds & Progressive Web Apps for student mobile and kiosk tablets.',
    projects: ['alexel', 'onesig', 'sigchat', 'epilketos'],
    links: ['react', 'ts', 'htmlcss'] },
  { id: 'sqlite', label: 'SQLite FTS5', cluster: 'web', weight: 1.02,
    idDesc: 'Indeks pencarian codebase lokal & simbol AST terisolasi di Alexel Studio.',
    enDesc: 'Worker-isolated local full-text & AST codebase indexing in Alexel Studio.',
    projects: ['alexel'],
    links: ['electron', 'pg', 'webrtc'] },
  { id: 'webrtc', label: 'WebRTC & WS', cluster: 'web', weight: 0.96,
    idDesc: 'Kolaborasi P2P CRDT Live Share dan ruang chat sekolah terenkripsi realtime.',
    enDesc: 'Realtime P2P CRDT Live Share and encrypted school chat rooms.',
    projects: ['alexel', 'sigchat'],
    links: ['sqlite', 'react'] },
  { id: 'mysql', label: 'MySQL & MariaDB', cluster: 'web', weight: 0.95,
    idDesc: 'Penyimpanan data kehadiran harian dan suara anonim pada sistem sekolah.',
    enDesc: 'Relational storage for daily attendance records and anonymous voting.',
    projects: ['epilketos', 'absensi'],
    links: ['php', 'dbeaver'] },

  /* Finance cluster */
  { id: 'idx', label: 'Pasar Modal (IDX)', cluster: 'finance', weight: 1.25,
    idDesc: 'Lulusan Sekolah Pasar Modal PT Bursa Efek Indonesia — memahami mekanisme bursa & emiten.',
    enDesc: 'Indonesia Stock Exchange Capital Market School graduate — market & equity fundamentals.',
    projects: [],
    links: ['fin_analysis', 'stocks', 'bookkeeping'] },
  { id: 'fin_analysis', label: 'Analisis Keuangan', cluster: 'finance', weight: 1.15,
    idDesc: 'Membaca laporan laba rugi, neraca, arus kas, dan pola pertumbuhan bisnis.',
    enDesc: 'Reading income statements, balance sheets, cash flows, and fundamental trends.',
    projects: ['onesig'],
    links: ['idx', 'stocks', 'bookkeeping'] },
  { id: 'stocks', label: 'Investasi & Saham', cluster: 'finance', weight: 1.05,
    idDesc: 'Prinsip bunga majemuk jangka panjang, valuasi dasar, dan disiplin alokasi modal.',
    enDesc: 'Long-term compounding principles, basic valuation, and disciplined capital allocation.',
    projects: [],
    links: ['idx', 'fin_analysis'] },
  { id: 'bookkeeping', label: 'Pencatatan Keuangan', cluster: 'finance', weight: 1.0,
    idDesc: 'Pencatatan arus kas rapi, rekonsiliasi transaksi, dan dompet koperasi digital.',
    enDesc: 'Clean cashflow ledgers, transaction reconciliation, and digital co-op wallets.',
    projects: ['onesig'],
    links: ['fin_analysis', 'pg'] },

  /* Tools cluster */
  { id: 'alexel_ide', label: 'Alexel Studio', cluster: 'tools', weight: 1.3,
    idDesc: 'Editor kode & IDE harian buatanku sendiri — lengkap dengan DB, API, Docker & MCP.',
    enDesc: 'My own daily-driver IDE — built-in DB client, HTTP API, Docker, and Live MCP.',
    projects: ['alexel', 'onesig', 'orvella'],
    links: ['electron', 'git', 'docker', 'dbeaver'] },
  { id: 'docker', label: 'Docker & Linux', cluster: 'tools', weight: 1.12,
    idDesc: 'Kontainerisasi FastAPI, PostgreSQL, sandbox 12 bahasa Orvella, dan deploy server.',
    enDesc: 'Containerizing FastAPI, PostgreSQL, Orvella 12-language sandboxes, and server deploys.',
    projects: ['alexel', 'onesig', 'orvella'],
    links: ['fastapi', 'pg', 'alexel_ide', 'macos'] },
  { id: 'git', label: 'Git & Terminal', cluster: 'tools', weight: 1.0,
    idDesc: 'Branching, diff review, remote SSH/WSL, dan otomasi CLI sehari-hari.',
    enDesc: 'Branching, diff reviews, SSH/WSL remotes, and daily CLI automation.',
    projects: ['alexel', 'epilketos', 'absensi'],
    links: ['alexel_ide', 'macos'] },
  { id: 'dbeaver', label: 'DBeaver & VS Code', cluster: 'tools', weight: 0.95,
    idDesc: 'Inspeksi skema database & referensi paritas Extension Host VS Code.',
    enDesc: 'Database schema inspection & VS Code Extension Host parity reference.',
    projects: ['alexel', 'onesig', 'absensi'],
    links: ['alexel_ide', 'mysql'] },

  /* Environment cluster */
  { id: 'macos', label: 'MacBook Air M1', cluster: 'env', weight: 1.2,
    idDesc: 'Workstation harian berbasis Apple Silicon M1 di macOS untuk build Electron & Docker.',
    enDesc: 'Daily Apple Silicon M1 workstation on macOS running Electron builds & Docker.',
    projects: ['alexel', 'onesig', 'orvella'],
    links: ['alexel_ide', 'git', 'docker'] }
]

/* Distribusi Fibonacci Sphere agar setiap bintang tersebar organik & merata di bola 3D. */
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5))
export const VERSE_NODES = RAW_NODES.map((node, i) => {
  const n = RAW_NODES.length
  const y = 1 - (i / (n - 1)) * 1.84 - 0.08
  const radius = Math.sqrt(Math.max(0, 1 - y * y))
  const theta = GOLDEN_ANGLE * i
  return {
    ...node,
    x: Math.cos(theta) * radius,
    y,
    z: Math.sin(theta) * radius
  }
})

export const VERSE_EDGES = (() => {
  const seen = new Set()
  const out = []
  VERSE_NODES.forEach((a) => {
    a.links.forEach((bId) => {
      const key = a.id < bId ? `${a.id}:${bId}` : `${bId}:${a.id}`
      if (seen.has(key)) return
      if (VERSE_NODES.some((n) => n.id === bId)) {
        seen.add(key)
        out.push([a.id, bId])
      }
    })
  })
  return out
})()
