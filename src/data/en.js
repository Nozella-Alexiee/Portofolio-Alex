/* Terjemahan Inggris isi situs. */
export const EN = {
  about: [
    "Hi, I'm Alex — currently a 12th-grade Software Engineering student at SIG Vocational School. My interest in finance started back in middle school, wanting to understand how to manage money so I wouldn't just spend it carelessly later in life.",
    'When I entered vocational school I chose software engineering, honestly without much enthusiasm. But over time I got to know coding and software engineering more deeply — and it just stuck with me until now.',
    'These two interests might seem unrelated, but to me they connect: both are about recognizing patterns and building something neat out of data.'
  ],
  journey: [
    ['Middle School', 'Started being curious about financial management & capital markets.'],
    ['Early Vocational', "Chose Software Engineering major, but honestly wasn't that motivated yet."],
    ['Over time', 'Got to know and fell in love with coding / software engineering.'],
    ['18 May 2026', 'Attended Capital Market School by Indonesia Stock Exchange, Surabaya.'],
    ['Now', '12th Grade Software Engineering student — building Alexel Studio (now v5.5.1) and real-world web apps.']
  ],
  pkl: ['Jan – Jun 2026', 'Internship (PKL) at PT Nale System Integrator, Malang. Assessment result: GOOD.'],
  fin: ['Basic Capital Market', 'Basic Financial Analysis', 'Investment & Stocks', 'Financial Recording'],
  env: ['Machine', 'Operating System', 'Development Tools', 'Backend Stack'],
  projects: {
    alexel: {
      badge: 'v5.5.1 · OPEN SOURCE',
      tag: 'Minimalist, fast, local-first open-source code editor & IDE.',
      desc: 'A desktop code editor I built myself, free and open source (MIT). Now at v5.5.1: zero-lag CodeMirror 6, native PTY terminals, LSP & multi-language DAP debugger, Git diff review, 5-engine DB client, .http API client, Docker, Remote Server v4 (SSH/WSL/Devcontainer), CRDT Live Share, Open VSX + Live MCP ecosystem hub, 8 WCAG AA adaptive designs, and optional native CLI AI agents.',
      points: [
        'Zero-lag CodeMirror 6 + worker-isolated AST & SQLite FTS5 search + 8 WCAG AA adaptive designs',
        'Native PTY terminals, verified Language Servers (LSP) & multi-language DAP debugger',
        'Connected Open Ecosystem v5.5.1: sandboxed Open VSX/.vsix + Live MCP Registry + Skills Hub',
        'Built-in dev tools: 5-engine DB client, .http client, Docker, Jupyter notebooks, Remote Server v4 & CRDT Live Share',
        'Optional native CLI AI agents (Claude Code, Codex, Gemini, Antigravity, Ollama, BYOK) · zero telemetry · macOS · Windows · Linux'
      ],
      links: ['Website & download', 'GitHub'],
      shots: ['Antartika theme', 'Database client', 'API client', 'Agent swarm', 'Notebook']
    },
    onesig: {
      badge: '11 ROLES',
      tag: 'The school record book — hub of the SIG ecosystem.',
      desc: 'The main app of SMK SIG: timetables, attendance, report grades, announcements, a school calendar, plus a digital wallet and a co-op store with QR checkout at the cashier. An account is created once here and also works in SIGChat and SIGlearning. Each role only sees what belongs to its job, and important changes go to an audit log.',
      points: ['When data disagrees, oneSIG is always right'],
      shots: ['Home', 'Co-op cashier', 'Grade sheet', 'Timetable']
    },
    sigchat: {
      tag: 'End-to-end encrypted school chat.',
      desc: 'A chat app only for people at the school, replacing WhatsApp groups for school matters. Messages are end-to-end encrypted, so even the server cannot read them. Class and subject groups are created automatically from oneSIG data, students can message the counsellor directly, and teachers can pin notices, run polls and share SIGlearning lesson cards.',
      points: ['Names, classes and roles come from oneSIG'],
      shots: ['Chat room', 'Dark mode', 'Subject group (phone)', 'Sign in (phone)']
    },
    siglearning: {
      badge: 'CP · QUIZ',
      tag: 'An online learning space for teachers and students.',
      desc: 'An online learning space. Teachers write learning outcomes and post lessons (video, PDF) and quizzes; students study and take quizzes any time, with progress tracking, exam practice and a class effort board. It opens from the oneSIG menu with no new password, and teachers can pull quiz scores into the oneSIG grade sheet.',
      points: ['Quiz scores are practice until they reach oneSIG'],
      shots: ['Home', 'Quiz', 'Progress', 'Teacher view']
    },
    orvella: {
      desc: 'A coding-learning platform open to anyone. Every chapter has four phases, and the code you write really runs in a sandbox. You learn inside Orvella OS, a desktop in the browser with a dock, windows, a Sandbox, a project Gallery and Orvi, the AI assistant. Classmates can code together in real time, and mentors write their own lessons in the Content Studio.',
      points: [
        'Understand → Practise → Quiz → Test',
        '12 languages: Python · JavaScript · C · C++ · Rust · Java · Kotlin · Go · PHP · SQL · HTML · CSS',
        'Your code actually runs, it is not just pattern-matched'
      ],
      shots: ['Orvella OS', 'Sandbox', 'Chapter: Understand']
    },
    epilketos: {
      badge: 'v2.0 · QUICK COUNT',
      tag: 'Digital student council elections.',
      desc: 'Digital student council elections at SMK Semen Gresik. Voters are verified by face recognition right in the browser, ballots are stored with no trace of who cast them, and the quick count turns straight into a printable official report. Runs as a kiosk-mode PWA on tablets.',
      points: ['In-browser face verification (face-api.js) · Kiosk PWA'],
      shots: ['Quick count', 'Ballot', 'Voting booth']
    },
    absensi: {
      name: 'Attendance System',
      badge: 'IN USE',
      tag: 'A web attendance system that is actually in use.',
      desc: 'A web-based attendance system, used for daily attendance recording along with summary reports for staff. It is currently used by PT Cipta Nirmala (RS SEMEN GRESIK)!',
      points: ['In active production at PT Cipta Nirmala (RS Semen Gresik)'],
      shots: ['Dashboard', 'Sign-in page', 'Leave & sick notes']
    }
  },
  certs: [
    { title: 'Capital Market School', kind: 'Finance', date: '18 May 2026 · Surabaya', status: 'PASSED' },
    { kind: '15 AI learning modules', date: '26 July 2026', status: 'PASSED' },
    { title: 'Internship (PKL)', kind: 'Internship · Malang', date: '1 Jan – 30 Jun 2026', status: 'GOOD' }
  ],
  hobi: {
    note: 'Songs that accompany me coding, studying, and looking at the night sky.',
    info: '137 songs • 8 hours 42 minutes',
    bintang: 'One of my favorite moments is sitting for a while and looking at the night sky — spotting stars between schoolwork and coding.',
    nyanyi: 'I also love singing, and I excel at high notes!'
  },
  contact: 'Open to web project collaborations or discussions about finance.'
}
