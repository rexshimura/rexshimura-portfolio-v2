export interface ProjectItem {
  id: string
  index: string
  title: string
  year: string
  featured?: boolean
  summary: string
  problem: string
  approach: string
  outcome: string
  stack: string[]
  liveUrl?: string
  repoUrl?: string
}

export interface EducationItem {
  school: string
  program: string
  level: string
  logo: string
}

export interface CertificationItem {
  id: string
  issuer: string
  title: string
  issued: string
  year: string
  summary: string
  image: string
  tags: string[]
}

export interface ExperimentItem {
  title: string
  year: string
  summary: string
  url: string
}

export interface ProcessStep {
  index: string
  title: string
  detail: string
}

export interface StackGroup {
  group: string
  items: string[]
}

export const PROFILE = {
  brand: 'Ravenlabs Development',
  brandIcon: '/icon/ravenlabs.png',
  name: 'John Paul P. Mahilom',
  aliases: 'Rexshimura · Yi Zaha',
  headline:
    'Context, Software, Web, and AI Engineering. Building fast, restrained interfaces with TypeScript and React. Open to full-time roles.',
  avatar: '/img/me3.jpg',
  email: 'jpmahilom24@gmail.com',
  gmailComposeUrl:
    'https://mail.google.com/mail/?view=cm&fs=1&to=jpmahilom24@gmail.com&su=Project%20%2F%20Role%20Inquiry',
  githubUrl: 'https://github.com/rexshimura',
  resumeUrl: '#resume',
  location: 'Cebu, Philippines (UTC+8)',
} as const

export const CORE_FOCUS = [
  'Context Engineering',
  'Software Engineering',
  'Web Engineering',
  'AI Engineering',
  'Game Development',
] as const

export const EMAIL_INQUIRY_OPTIONS = [
  {
    label: 'Website / App Inquiry',
    hint: 'Custom build or redesign',
    subject: 'Website / App Inquiry',
  },
  {
    label: 'Project Inquiry',
    hint: 'Freelance or collaboration',
    subject: 'Project Inquiry',
  },
  {
    label: 'Role Inquiry',
    hint: 'Full-time or contract role',
    subject: 'Role Inquiry',
  },
] as const

export function buildGmailComposeUrl(subject: string) {
  const params = new URLSearchParams({
    view: 'cm',
    fs: '1',
    to: PROFILE.email,
    su: subject,
  })
  return `https://mail.google.com/mail/?${params.toString()}`
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'project-01',
    index: '01',
    title: 'Design System & Component Kit',
    year: '2026',
    featured: true,
    summary:
      'Accessible React + Tailwind primitive library built for sub-100ms interaction feedback.',
    problem:
      'Product teams were shipping inconsistent modals, jittery number counters, and bloated CSS.',
    approach:
      'Standardized concentric corner tokens, tabular numeric utilities, and keyboard-first primitives on top of Base UI and Tailwind v4.',
    outcome:
      'Cut UI bundle overhead by 34% and unified light/dark theming across 18 core views.',
    stack: ['TypeScript', 'React', 'Tailwind v4', 'Base UI'],
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com/rexshimura',
  },
  {
    id: 'project-02',
    index: '02',
    title: 'Realtime Telemetry Dashboard',
    year: '2025',
    featured: true,
    summary:
      'High-density metrics workspace with zero layout shift and geometry-matched skeleton states.',
    problem:
      'Live metric updates caused horizontal text jitter and jarring spinner flashes on route changes.',
    approach:
      'Enforced tabular-nums across all data cells, rolling digit transitions, and exact-geometry skeleton loaders.',
    outcome:
      'Eliminated CLS (0.00) and kept interaction latency under 120ms during 10k-row filtering.',
    stack: ['React', 'TypeScript', 'Vite', 'TanStack Query'],
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com/rexshimura',
  },
  {
    id: 'project-03',
    index: '03',
    title: 'Minimal Commerce Checkout',
    year: '2025',
    featured: true,
    summary:
      'Mobile-first checkout flow designed around Fitts’s Law and progressive disclosure.',
    problem:
      'High mobile drop-off caused by cramped touch targets and multi-page form redirects.',
    approach:
      'Collapsed steps into inline expanding containers with 44px+ touch targets and instant validation.',
    outcome:
      'Reduced mobile checkout completion time from 95s to 42s in usability testing.',
    stack: ['TypeScript', 'React', 'Xendit', 'Tailwind CSS'],
    repoUrl: 'https://github.com/rexshimura',
  },
  {
    id: 'project-04',
    index: '04',
    title: 'Context Packager CLI',
    year: '2026',
    summary:
      'Bundles repository structure, constraints, and diffs into deterministic LLM prompt context.',
    problem:
      'Manual copy-pasting of files into AI workflows wasted tokens and missed dependency context.',
    approach:
      'Built a fast file-graph walker with token-budget trimming and structured markdown output.',
    outcome:
      'Reduced prompt prep time by 70% while keeping context payloads under target token limits.',
    stack: ['TypeScript', 'Node.js', 'CLI', 'Context Engineering'],
    repoUrl: 'https://github.com/rexshimura',
  },
  {
    id: 'project-05',
    index: '05',
    title: 'ESP32 Sensor Stream',
    year: '2025',
    summary:
      'Lightweight MQTT-to-WebSocket bridge for real-time hardware telemetry.',
    problem:
      'Sensor readings from edge microcontrollers suffered from dropped packets and polling lag.',
    approach:
      'Paired ESP32 interrupt-driven sampling with a low-overhead Node.js WebSocket relay.',
    outcome:
      'Sustained sub-150ms sensor-to-browser updates across 4 concurrent hardware nodes.',
    stack: ['C++', 'ESP32', 'Node.js', 'WebSockets'],
    repoUrl: 'https://github.com/rexshimura',
  },
  {
    id: 'project-06',
    index: '06',
    title: 'Groq + Gemini Model Router',
    year: '2025',
    summary:
      'Fallback-aware AI inference wrapper with latency and token budget tracking.',
    problem:
      'Single-provider API calls stalled user flows during rate limits or regional spikes.',
    approach:
      'Implemented automatic provider failover between Groq AI, Gemini AI, and OpenAI API.',
    outcome:
      'Maintained 99.8% completion rate across structured extraction tasks.',
    stack: ['Python', 'Flask', 'Groq AI', 'Gemini AI'],
    repoUrl: 'https://github.com/rexshimura',
  },
]

export const EXPERIMENTS: ExperimentItem[] = [
  {
    title: 'Context Packager CLI',
    year: '2026',
    summary: 'Bundles repo structure and constraints into deterministic LLM prompt context.',
    url: 'https://github.com/rexshimura',
  },
  {
    title: 'ESP32 Sensor Stream',
    year: '2025',
    summary: 'Lightweight MQTT-to-WebSocket bridge for real-time hardware telemetry.',
    url: 'https://github.com/rexshimura',
  },
  {
    title: 'Groq + Gemini Router',
    year: '2025',
    summary: 'Fallback-aware inference wrapper with latency and token budget tracking.',
    url: 'https://github.com/rexshimura',
  },
  {
    title: 'Concentric Radius Lint',
    year: '2026',
    summary: 'Small Tailwind utility check for nested container border-radius math.',
    url: 'https://github.com/rexshimura',
  },
]

export const PROCESS_STEPS: ProcessStep[] = [
  {
    index: '01',
    title: 'Context & Directness',
    detail: 'Lock down the context first, then solve the core problem directly without bloat.',
  },
  {
    index: '02',
    title: 'Optimization First',
    detail: 'Lean bundles, fast execution, and minimal overhead come before ornament.',
  },
  {
    index: '03',
    title: 'Design Follows Function',
    detail: 'Good design matters, but a fast, solid system always comes first.',
  },
]

export const EDUCATION: EducationItem[] = [
  {
    school: 'Cebu Technological University – Main Campus',
    program: 'Bachelor of Science in Information Technology (BSIT)',
    level: '4TH YEAR',
    logo: '/icon/school_logo.png',
  },
  {
    school: 'Asian Institute of Computer Studies (AICS) – Cebu',
    program: 'Information and Communications Technology (ICT Strand)',
    level: 'SENIOR HIGH',
    logo: '/icon/aics.png',
  },
  {
    school: 'Abellana National School',
    program: 'Draftsmanship & Technical Drawing Specialization',
    level: 'JUNIOR HIGH',
    logo: '/icon/ans.png',
  },
]

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'fcc-rwd',
    issuer: 'freeCodeCamp',
    title: 'Responsive Web Design',
    issued: 'Issued July 20, 2023',
    year: '2023',
    summary:
      'Core proficiency in HTML5, CSS3, Flexbox, CSS Grid, and responsive layout strategies across devices.',
    image: '/cert/ct_2.png',
    tags: ['HTML5', 'CSS3', 'Responsive'],
  },
  {
    id: 'ixdf-uiux',
    issuer: 'Interaction Design Foundation',
    title: 'UI/UX Design Fundamentals',
    issued: 'Issued May 25, 2024',
    year: '2024',
    summary:
      'Focused training on wireframing, component-driven design systems, user journeys, and usability testing.',
    image: '/cert/ct_5.png',
    tags: ['UI/UX', 'Design Systems', 'Wireframing'],
  },
  {
    id: 'cisco-ne',
    issuer: 'Cisco Networking Academy',
    title: 'Cisco Networking Essentials',
    issued: 'Issued April 15, 2024',
    year: '2024',
    summary:
      'Foundational knowledge and skills in networking protocols, IP routing, and network hardware architecture.',
    image: '/cert/cisco.png',
    tags: ['Networking', 'IP Routing', 'Architecture'],
  },
]

export const TECH_STACK: StackGroup[] = [
  {
    group: 'Frameworks, Markup, Styles & Tools',
    items: [
      'React',
      'React Native',
      'Expo',
      'Inertia.js',
      'Next.js',
      'Vue',
      'Vite',
      'Laravel',
      'Tailwind CSS',
      'Bootstrap',
      'Xendit',
      'HTML5',
      'CSS3',
      'HTML',
      'CSS',
    ],
  },
  {
    group: 'Languages',
    items: [
      'JavaScript',
      'TypeScript',
      'PHP',
      'Java',
      'Python',
      'C',
      'C++',
      'C#',
      'SQL',
      'Bash',
      'Shell Scripting',
    ],
  },
  {
    group: 'Backend, Cloud & AI',
    items: [
      'Node.js',
      'Google Firebase',
      'AWS',
      'Vercel',
      'Flask',
      'Django',
      'Groq AI',
      'Gemini AI',
      'OpenAI API',
      'Supabase',
    ],
  },
  {
    group: 'IoT & Networking',
    items: [
      'Arduino UNO',
      'Raspberry Pi',
      'ESP32',
      'Sensors',
      'Cisco Packet Tracer',
      'VLSM',
      'IP Subnetting',
    ],
  },
  {
    group: 'Databases & GUI',
    items: [
      'MySQL',
      'PostgreSQL',
      'MongoDB',
      'Firestore',
      'QT Designer',
      'Figma',
    ],
  },
  {
    group: 'Tools & Productivity',
    items: [
      'Git',
      'GitHub',
      'VS Code',
      'Notion',
      'Trello',
      'JetBrains',
      'Arduino IDE',
      'ClickUp',
      'Photoshop',
      'Canva',
    ],
  },
]
