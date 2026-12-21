export type ProjectCategory =
  | 'Websites'
  | 'Integrated AI'
  | 'Desktop'
  | 'Extensions'
  | 'IoT'
  | 'Games'
  | 'Tools'

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'Websites',
  'Integrated AI',
  'Desktop',
  'Extensions',
  'IoT',
  'Games',
  'Tools',
]

export type ProjectMediaAsset = string | { light: string; dark: string }

export function resolveMediaAsset(asset: ProjectMediaAsset, isDark: boolean): string {
  return typeof asset === 'string' ? asset : isDark ? asset.dark : asset.light
}

export interface ProjectItem {
  id: string
  index: string
  title: string
  year: string
  category: ProjectCategory
  featured?: boolean
  summary: string
  problem: string
  approach: string
  outcome: string
  stack: string[]
  thumbnail?: ProjectMediaAsset
  supportingImages?: ProjectMediaAsset[]
  liveUrl?: string
  repoUrl?: string
}

export interface ExperimentItem {
  title: string
  year: string
  summary: string
  url: string
  thumbnail: string
}

export interface ProcessStep {
  index: string
  title: string
  detail: string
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
    'Prototyping unique solutions to complex problems. Context, Software, Web, and AI Engineering with TypeScript and React. Open to research collaborations and full-time roles.',
  avatar: '/img/me3.jpg',
  email: 'jpmahilom24@gmail.com',
  gmailComposeUrl:
    'https://mail.google.com/mail/?view=cm&fs=1&to=jpmahilom24@gmail.com&su=Project%20%2F%20Role%20Inquiry',
  githubUrl: 'https://github.com/rexshimura',
  linkedinUrl: 'https://www.linkedin.com/in/john-paul-mahilom-2557b7397/',
  researchGateUrl: 'https://www.researchgate.net/profile/John-Paul-Mahilom',
  instagramUrl: 'https://www.instagram.com/rexshimura/',
  tiktokUrl: 'https://www.tiktok.com/@rexshimura',
  resumeUrl: '/docs/john-paul-mahilom-resume.pdf',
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
    id: 'ensemble',
    index: 'CAPSTONE',
    title: 'Ensemble: Real-Time Video Collaboration & Freelance Marketplace',
    year: '2026',
    category: 'Integrated AI',
    featured: true,
    summary:
      'A structure-first, real-time video collaboration workspace and freelance marketplace platform with integrated AI review workflows.',
    problem:
      'Video editors and clients relied on scattered chat threads, static file links, and manual review notes.',
    approach:
      'Built a unified workspace combining frame-accurate review, freelance matching, and AI-assisted feedback.',
    outcome:
      'Completed and defended BSIT Capstone at Cebu Technological University – Main Campus (skills test passed), consolidating real-time collaboration and marketplace workflows.',
    stack: ['Real-Time', 'Video-Collaboration', 'Marketplace', 'AI'],
    thumbnail: {
      light: '/projects/ensemble/thumb-light.jpg',
      dark: '/projects/ensemble/thumb-dark.jpg',
    },
    supportingImages: [
      {
        light: '/projects/ensemble/en-l-1.png',
        dark: '/projects/ensemble/en-d-1.png',
      },
      {
        light: '/projects/ensemble/en-l-2.png',
        dark: '/projects/ensemble/en-d-2.png',
      },
      {
        light: '/projects/ensemble/en-l-3.png',
        dark: '/projects/ensemble/en-d-3.png',
      },
      {
        light: '/projects/ensemble/en-l-4.png',
        dark: '/projects/ensemble/en-d-4.png',
      },
      {
        light: '/projects/ensemble/en-l-5.png',
        dark: '/projects/ensemble/en-d-5.png',
      },
      '/projects/ensemble/en-dl-6.png',
    ],
  },
  {
    id: 'hexel',
    index: '07',
    title: 'Hexel — Sprite & Paint Maker Studio',
    year: '2026',
    category: 'Tools',
    featured: true,
    summary:
      'A fast browser-based sprite and paint maker studio with pixel art, paper drawing pens, layers per frame, onion skinning, animated GIF export, and a community showcase.',
    problem:
      'Quickly sketching animated sprites and frame-by-frame pixel art in the browser often meant juggling heavy desktop suites or stripped-down tools.',
    approach:
      'Built a studio workspace with React, TypeScript, and Zustand supporting per-frame layers, onion skinning, paper drawing pens, gifenc GIF export, and Firebase-backed community sharing.',
    outcome:
      'Shipped live on Vercel as an all-in-one browser studio for pixel art, frame animations, and pen-and-paper drawing.',
    stack: ['TypeScript', 'React', 'Zustand', 'Firebase'],
    thumbnail: {
      light: '/projects/hexel/thumb-light.png',
      dark: '/projects/hexel/thumb-dark.png',
    },
    supportingImages: [
      '/projects/hexel/hexel_1.jpg',
      '/projects/hexel/hexel_2.png',
      '/projects/hexel/hexel_3.jpg',
      '/projects/hexel/hexel_4.jpg',
      '/projects/hexel/hexel_5.png',
      '/projects/hexel/hexel_6.png',
    ],
    repoUrl: 'https://github.com/rexshimura/hexel-studio',
    liveUrl: 'https://hexel-studio-omega.vercel.app/',
  },
  {
    id: 'moalboal',
    index: '06',
    title: 'Moalboal Tourist Website',
    year: '2023',
    category: 'Websites',
    summary:
      'An interactive tourism web platform designed to highlight local attractions, guides, and seamless destination discovery for travelers visiting Moalboal.',
    problem:
      'Visitors lacked a centralized, fast-loading guide to local attractions, activities, and routes.',
    approach:
      'Structured destination discovery into clean visual sections with mobile-first navigation.',
    outcome:
      'Shipped live on Vercel with fast media browsing and clear local attraction directories.',
    stack: ['Tourism', 'Webapp', 'Discovery'],
    thumbnail: '/projects/moalboal/moalboal_1.png',
    supportingImages: [
      '/projects/moalboal/moalboal_2.png',
      '/projects/moalboal/moalboal_3.png',
      '/projects/moalboal/moalboal_4.png',
      '/projects/moalboal/moalboal_5.png',
      '/projects/moalboal/moalboal_6.png',
      '/projects/moalboal/moalboal_7.png',
    ],
    repoUrl: 'https://github.com/Yohhannn/Moalboal_Tourist_Website',
    liveUrl: 'https://moalboal-website.vercel.app/',
  },
  {
    id: 'cookmate',
    index: '01',
    title: 'CookMate AI Chatbot',
    year: '2025',
    category: 'Integrated AI',
    featured: true,
    summary:
      'AI Kitchen Assistant using natural language chat to generate and personalize recipes.',
    problem:
      'Home cooks needed quick recipe ideas tailored to available ingredients without digging through ad-heavy blogs.',
    approach:
      'Connected an LLM chat interface with structured recipe generation and personalization prompts.',
    outcome:
      'Deployed live frontend delivering instant ingredient-based meal suggestions.',
    stack: ['AI', 'LLM', 'Chatbot'],
    thumbnail: {
      light: '/projects/cookmate/thumb.png',
      dark: '/projects/cookmate/thumb-dark.png',
    },
    supportingImages: [
      '/projects/cookmate/cookmate_1.png',
      '/projects/cookmate/cookmate_2.png',
      '/projects/cookmate/cookmate_3.png',
      '/projects/cookmate/cookmate_4.png',
      '/projects/cookmate/cookmate_5.png',
      '/projects/cookmate/cookmate_6.png',
      '/projects/cookmate/cookmate_7.png',
    ],
    repoUrl: 'https://github.com/rexshimura/CookMate',
    liveUrl: 'https://cookmate-frontend.vercel.app/',
  },
  {
    id: 'oprms',
    index: '04',
    title: 'Operational Requisition and Procurement Management System (OPRMS)',
    year: '2025',
    category: 'Websites',
    summary:
      'A web-based ERP platform for BCJ Logistics that integrates requisition, inventory, and procurement subsystems into a secure, role-based workflow.',
    problem:
      'Manual paper and spreadsheet handoffs slowed down requisition approvals and inventory tracking.',
    approach:
      'Built a role-based ERP unifying requisition, inventory, and procurement into one digital pipeline.',
    outcome:
      'Replaced manual tracking workflows for BCJ Logistics with auditable, role-gated operations.',
    stack: ['ERP', 'Client-Based', 'Procurement', 'Management'],
    thumbnail: '/projects/oprms/oprms_1.png',
    supportingImages: [
      '/projects/oprms/oprms_2.png',
      '/projects/oprms/oprms_3.png',
      '/projects/oprms/oprms_4.png',
      '/projects/oprms/oprms_5.png',
      '/projects/oprms/oprms_6.png',
      '/projects/oprms/oprms_7.png',
    ],
    repoUrl:
      'https://github.com/edmark1434/Operational-Requisition-and-Procurement-Management-System',
  },
  {
    id: 'proev',
    index: '02',
    title: 'ProEv: Instructor Evaluation Profiling System with Facial Recognition',
    year: '2025',
    category: 'Integrated AI',
    featured: true,
    summary:
      'Digital platform with integrated facial recognition (AWS) for secure profiling and evaluation.',
    problem:
      'Traditional instructor evaluations lacked identity verification and centralized profiling.',
    approach:
      'Integrated AWS facial recognition with secure evaluation workflows and analytics views.',
    outcome:
      'Delivered automated identity-verified evaluation profiling and reporting.',
    stack: ['AWS', 'Facial Recognition', 'Evaluation', 'Profiling'],
    thumbnail: {
      light: '/projects/proev/thumb.png',
      dark: '/projects/proev/thumb-dark.png',
    },
    supportingImages: [
      '/projects/proev/banner.png',
      '/projects/proev/face.png',
      '/projects/proev/front.png',
      '/projects/proev/stat.png',
    ],
    repoUrl: 'https://github.com/rexshimura/instructor-eval',
  },
  {
    id: 'petmosphere',
    index: '07',
    title: 'Petmosphere',
    year: '2024',
    category: 'Websites',
    summary:
      'Centralized online adoption hub connecting future pet parents with animals in need.',
    problem:
      'Local shelters and adopters had no single organized directory to match pets with homes.',
    approach:
      'Created a centralized adoption web app with clear pet profiles and inquiry flows.',
    outcome:
      'Unified pet listings and adoption discovery into one accessible web platform.',
    stack: ['Adoption', 'Webapp', 'Centralized'],
    thumbnail: '/projects/petmosphere/petmosphere_5.png',
    supportingImages: [
      '/projects/petmosphere/petmosphere_2.png',
      '/projects/petmosphere/petmosphere_3.png',
      '/projects/petmosphere/petmosphere_4.png',
      '/projects/petmosphere/petmosphere_1.png',
    ],
    repoUrl: 'https://github.com/Yohhannn/Petmosphere-System',
  },
  {
    id: 'barangay-records',
    index: '03',
    title: 'MaPro: Barangay Records System',
    year: '2025',
    category: 'Websites',
    featured: true,
    summary:
      'Streamlined operations hub for citizen data, automated statistics, and transaction logging.',
    problem:
      'Manual barangay record-keeping made citizen lookups and statistical reporting slow and error-prone.',
    approach:
      'Automated citizen record indexing, transaction logs, and summary statistics.',
    outcome:
      'Centralized community records and sped up daily administrative reporting.',
    stack: ['Python', 'QT Designer', 'PostgreSQL', 'Automation'],
    thumbnail: {
      light: '/projects/mapro/thumb.png',
      dark: '/projects/mapro/thumb-dark.png',
    },
    supportingImages: [
      '/projects/mapro/6.png',
      '/projects/mapro/1.jpg',
      '/projects/mapro/2.jpg',
      '/projects/mapro/4.jpg',
      '/projects/mapro/5.jpg',
      '/projects/mapro/3.jpg',
      '/projects/mapro/7.jpg',
    ],
    repoUrl: 'https://github.com/rexshimura/barangay-records',
  },
  {
    id: 'carut',
    index: '08',
    title: 'CARUT (Clipboard Auto-Redirector Utility)',
    year: '2025',
    category: 'Desktop',
    summary:
      'A lightweight, background automation engine designed to eliminate the tedious steps of manual screenshot saving.',
    problem:
      'Manually saving and sorting clipboard screenshots interrupted fast development workflows.',
    approach:
      'Built a low-overhead desktop background utility that intercepts and routes clipboard captures automatically.',
    outcome:
      'Published open-source utility with dedicated download page and zero manual save steps.',
    stack: ['Automation', 'Utility', 'Desktop', 'Background'],
    thumbnail: '/projects/carut/carut_1.png',
    supportingImages: [
      '/projects/carut/carut_2.png',
      '/projects/carut/carut_3.png',
      '/projects/carut/carut_4.png',
      '/projects/carut/carut_5.png',
    ],
    repoUrl: 'https://github.com/rexshimura/clipboard-interceptor-util',
    liveUrl: 'https://rexshimura.github.io/clipboard-interceptor-util/',
  },
  {
    id: 'cropcap',
    index: '09',
    title: 'CropCap',
    year: '2025',
    category: 'Extensions',
    summary:
      'A simple crop & capture web extension turning clips into GIFs in seconds.',
    problem:
      'Recording quick UI demos into shareable GIFs usually required heavy desktop screen-recording tools.',
    approach:
      'Built a lightweight Chrome extension for instant region cropping and GIF export.',
    outcome:
      'Reduced clip-to-GIF capture to a single browser action.',
    stack: ['GIF', 'Tool', 'Chrome Extension'],
    thumbnail: '/projects/cropcap/cropcap_1.png',
    supportingImages: [
      '/projects/cropcap/cropcap_2.png',
      '/projects/cropcap/cropcap_3.png',
      '/projects/cropcap/cropcap_4.png',
      '/projects/cropcap/cropcap_5.png',
      '/projects/cropcap/cropcap_6.png',
    ],
    repoUrl: 'https://github.com/rexshimura/cropcap-chrome-extention-dev',
    liveUrl:
      'https://drive.google.com/uc?export=download&id=1NIWM3yVPCnX4Jhb3oz35dbt3VsfhGTie',
  },
  {
    id: 'unit-battle-sim',
    index: '11',
    title: 'Unit Battle Simulator',
    year: '2025',
    category: 'Games',
    summary:
      'A red-vs-blue sandbox simulator built for strategic unit battle testing.',
    problem:
      'Testing unit matchups and wave balance required a fast, visual sandbox environment.',
    approach:
      'Implemented a browser-based red-vs-blue simulation loop with real-time unit interactions.',
    outcome:
      'Deployed playable simulator on GitHub Pages.',
    stack: ['Game', 'Simulator', 'Battle'],
    thumbnail: '/projects/unit-battle-sim/ubs_1.png',
    supportingImages: [
      '/projects/unit-battle-sim/ubs_2.png',
      '/projects/unit-battle-sim/ubs_3.png',
      '/projects/unit-battle-sim/ubs_4.png',
      '/projects/unit-battle-sim/ubs_5.png',
      '/projects/unit-battle-sim/ubs_6.png',
      '/projects/unit-battle-sim/ubs_7.png',
    ],
    repoUrl: 'https://github.com/rexshimura/unit-battle',
    liveUrl: 'https://rexshimura.github.io/unit_battle_simulator/',
  },
  {
    id: 'fishtyper',
    index: '05',
    title: 'FishTyper',
    year: '2025',
    category: 'Games',
    summary:
      'A deep-sea survival typing game where you dive deeper every second and fend off aggressive marine life by typing.',
    problem:
      'Standard typing drills feel repetitive without escalating pressure or arcade feedback.',
    approach:
      'Combined depth-based difficulty scaling with word-targeted enemy encounters.',
    outcome:
      'Shipped playable arcade typing game on GitHub Pages.',
    stack: ['Game', 'Typing', 'Survival', 'Arcade'],
    thumbnail: '/projects/fishtyper/fishtyper_1.png',
    supportingImages: [
      '/projects/fishtyper/fishtyper_2.png',
      '/projects/fishtyper/fishtyper_3.png',
      '/projects/fishtyper/fishtyper_4.png',
      '/projects/fishtyper/fishtyper_5.png',
      '/projects/fishtyper/fishtyper_6.png',
      '/projects/fishtyper/fishtyper_7.png',
    ],
    repoUrl: 'https://github.com/rexshimura/FishTyper',
    liveUrl: 'https://rexshimura.github.io/FishTyper/',
  },
  {
    id: 'cat-vs-evil',
    index: '13',
    title: 'Cat vs Evil',
    year: '2025',
    category: 'Games',
    featured: true,
    summary:
      'A tower defense strategy game with themed worlds, a Field Almanac, and an Admin Studio map editor.',
    problem:
      'Balancing wave-based tower defense maps required custom tooling alongside core gameplay.',
    approach:
      'Built themed defense mechanics paired with an in-game Field Almanac and Admin Studio map editor.',
    outcome:
      'Completed full tower defense loop with custom map authoring tools.',
    stack: ['Game', 'Tower Defense', 'Strategy'],
    thumbnail: '/projects/cat-vs-evil/banner.jpg',
    supportingImages: [
      '/projects/cat-vs-evil/catvsevil_1.jpg',
      '/projects/cat-vs-evil/catvsevil_2.jpg',
      '/projects/cat-vs-evil/catvsevil_3.jpg',
      '/projects/cat-vs-evil/catvsevil_4.jpg',
      '/projects/cat-vs-evil/catvsevil_5.jpg',
      '/projects/cat-vs-evil/catvsevil_6.jpg',
    ],
    repoUrl: 'https://github.com/rexshimura/cat-vs-evil',
  },
  {
    id: 'ball-battle-sim',
    index: '14',
    title: 'Ball Battle Simulator',
    year: '2025',
    category: 'Games',
    summary:
      'A tactical physics-based sandbox battle simulator where you deploy armed balls onto Blue vs. Red zones and watch real-time combat.',
    problem:
      'Wanted a responsive physics sandbox supporting trajectory aiming, shields, and ability collisions.',
    approach:
      'Engineered real-time 2D arena physics with configurable loadouts and launch trajectories.',
    outcome:
      'Deployed live on Vercel with interactive arena combat.',
    stack: ['Game', 'Simulator', 'Physics', 'Sandbox'],
    thumbnail: '/projects/ball-battle-sim/banner.jpg',
    supportingImages: [
      '/projects/ball-battle-sim/bbs_1.png',
      '/projects/ball-battle-sim/bbs_2.jpg',
      '/projects/ball-battle-sim/bbs_3.jpg',
      '/projects/ball-battle-sim/bbs_4.jpg',
      '/projects/ball-battle-sim/bbs_5.png',
      '/projects/ball-battle-sim/bbs_6.jpg',
    ],
    repoUrl: 'https://github.com/rexshimura/ball-battle-simulator',
    liveUrl: 'https://ball-battle-simulator.vercel.app/',
  },
  {
    id: 'soundlab',
    index: '15',
    title: 'SoundLab',
    year: '2025',
    category: 'Tools',
    summary:
      'An interactive web application for audio processing, sound design, and experimental media playback.',
    problem:
      'Experimenting with web audio playback and sound shaping needed a clean, browser-native interface.',
    approach:
      'Built an interactive Web Audio workspace for real-time audio manipulation.',
    outcome:
      'Shipped live on Vercel for browser-based sound experimentation.',
    stack: ['Audio', 'Webapp', 'Sound', 'Tool'],
    thumbnail: '/projects/soundlab/soundlab_1.png',
    supportingImages: [
      '/projects/soundlab/soundlab_2.png',
      '/projects/soundlab/soundlab_3.png',
      '/projects/soundlab/soundlab_4.png',
      '/projects/soundlab/soundlab_5.png',
      '/projects/soundlab/soundlab_6.png',
      '/projects/soundlab/soundlab_7.png',
    ],
    repoUrl: 'https://github.com/rexshimura/project-soundlab',
    liveUrl: 'https://project-soundlab.vercel.app/',
  },
  {
    id: 'asciicam',
    index: '16',
    title: 'Ascii Cam',
    year: '2025',
    category: 'Tools',
    summary:
      'A live retro webcam app that converts your camera feed into customizable text art and framed PNG snapshots.',
    problem:
      'Rendering live video streams into crisp ASCII characters at smooth framerates in the browser.',
    approach:
      'Sampled HTML5 Canvas pixel luminance in real time and mapped to customizable ASCII character ramps.',
    outcome:
      'Deployed live on Vercel with one-click framed PNG snapshot exports.',
    stack: ['ASCII', 'Webcam', 'Tool', 'Canvas'],
    thumbnail: '/projects/asciicam/asciicam_1.png',
    supportingImages: [
      '/projects/asciicam/asciicam_2.png',
      '/projects/asciicam/asciicam_3.png',
      '/projects/asciicam/asciicam_4.png',
      '/projects/asciicam/asciicam_5.png',
      '/projects/asciicam/asciicam_6.png',
      '/projects/asciicam/asciicam_7.png',
    ],
    repoUrl: 'https://github.com/rexshimura/ascii_cam',
    liveUrl: 'https://rexshimura-ascii-cam.vercel.app/',
  },
]

export const EXPERIMENTS: ExperimentItem[] = [
  {
    title: 'CARUT Clipboard Utility',
    year: '2025',
    summary: 'Background desktop engine eliminating manual screenshot saving.',
    url: 'https://github.com/rexshimura/clipboard-interceptor-util',
    thumbnail: '/projects/carut/carut_1.png',
  },
  {
    title: 'CropCap Extension',
    year: '2025',
    summary: 'Chrome extension turning cropped browser clips into GIFs in seconds.',
    url: 'https://github.com/rexshimura/cropcap-chrome-extention-dev',
    thumbnail: '/projects/cropcap/cropcap_1.png',
  },
  {
    title: 'SoundLab',
    year: '2025',
    summary: 'Browser-based audio processing and experimental media playback.',
    url: 'https://project-soundlab.vercel.app/',
    thumbnail: '/projects/soundlab/soundlab_1.png',
  },
  {
    title: 'Ascii Cam',
    year: '2025',
    summary: 'Live retro webcam feed converted into customizable ASCII art.',
    url: 'https://rexshimura-ascii-cam.vercel.app/',
    thumbnail: '/projects/asciicam/asciicam_1.png',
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
    id: 'ey-microsoft-ai',
    issuer: 'EY & Microsoft',
    title: 'AI Skills Passport',
    issued: 'Completed 2026',
    year: '2026',
    summary:
      'Completed both the general and employability sections covering foundational AI skills, Sustainability, Business & Entrepreneurship, or Technology.',
    image: '/cert/ey-microsoft.jpg',
    tags: ['AI', 'Microsoft', 'Employability'],
  },
  {
    id: 'fcc-rwd',
    issuer: 'freeCodeCamp',
    title: 'Responsive Web Design',
    issued: 'Issued December 20, 2026',
    year: '2026',
    summary:
      'Representing ~300 hours of coursework and a 100% exam pass in HTML5, CSS3, Flexbox, CSS Grid, and responsive layout strategies across devices.',
    image: '/cert/freecodecamp-rwd-2026.jpg',
    tags: ['HTML5', 'CSS3', 'Responsive'],
  },
  {
    id: 'cisco-cyber',
    issuer: 'Cisco Networking Academy',
    title: 'Introduction to Cybersecurity',
    issued: 'Issued April 24, 2026',
    year: '2026',
    summary:
      'Verified Credly badge covering cyber best practices, network vulnerabilities, threat detection, defense, and data privacy and confidentiality.',
    image: '/cert/cisco-cybersecurity.jpg',
    tags: ['Cybersecurity', 'Threat Detection', 'Privacy'],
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

export interface GalleryItem {
  id: string
  src: string
  caption: string
}

export const CRAFT_GALLERY: GalleryItem[] = [
  {
    id: 'gallery-01',
    src: '/gallery/01.jpg',
    caption: 'Debugging PySide6 controllers for Barangay Records & Statistics System.',
  },
  {
    id: 'gallery-02',
    src: '/gallery/02.jpg',
    caption: 'Side-by-side TypeScript and live Requisitions UI for BCJ Logistics.',
  },
  {
    id: 'gallery-03',
    src: '/gallery/03.jpg',
    caption: 'CookMate mobile responsive testing and Git commit log.',
  },
  {
    id: 'gallery-04',
    src: '/gallery/04.jpg',
    caption: 'JetBrains Educational Pack renewal.',
  },
  {
    id: 'gallery-05',
    src: '/gallery/05.jpg',
    caption: 'MaPro Laravel + React dashboard in local development.',
  },
  {
    id: 'gallery-06',
    src: '/gallery/06.jpg',
    caption: 'Setting up Kali Linux & VirtualBox lab environment.',
  },
  {
    id: 'gallery-07',
    src: '/gallery/07.jpg',
    caption: 'ASUS TUF Gaming A15 dev workstation.',
  },
  {
    id: 'gallery-08',
    src: '/gallery/08.jpg',
    caption: 'Arduino, keypad, and breadboard sensor kit.',
  },
  {
    id: 'gallery-09',
    src: '/gallery/09.jpg',
    caption: 'Figma Marketplace screens for Project Ensemble.',
  },
  {
    id: 'gallery-10',
    src: '/gallery/10.jpg',
    caption: 'Ensemble interactive prototype flow wiring in Figma.',
  },
  {
    id: 'gallery-11',
    src: '/gallery/11.jpg',
    caption: 'Arduino keypad and 16x2 LCD prototype with Arduino IDE.',
  },
  {
    id: 'gallery-12',
    src: '/gallery/12.jpg',
    caption: 'IoT workbench wiring with coin acceptor, sensors, and microcontroller.',
  },
  {
    id: 'gallery-13',
    src: '/gallery/13.jpg',
    caption: 'Completed IoT smart locker cabinet hardware build.',
  },
  {
    id: 'gallery-14',
    src: '/gallery/14.jpg',
    caption: 'Bound BSIT Capstone manuscript for Project Ensemble (May 2026).',
  },
  {
    id: 'gallery-15',
    src: '/gallery/15.jpg',
    caption: 'Late-night Discord co-working session on EnsembleProject.',
  },
]

export interface HardwareItem {
  id: string
  name: string
  role: string
  image: string
}

export const CRAFT_HARDWARE: HardwareItem[] = [
  {
    id: 'hw-tuf',
    name: 'ASUS TUF Gaming A15',
    role: 'Primary Workstation',
    image: '/hardware/h1.png',
  },
  {
    id: 'hw-nvision',
    name: 'N-Vision Monitor',
    role: 'Primary Display',
    image: '/hardware/h7.png',
  },
  {
    id: 'hw-kaifan',
    name: 'KAIFAN Monitor',
    role: 'Secondary Display',
    image: '/hardware/h6.png',
  },
  {
    id: 'hw-razer',
    name: 'Razer RGB Keyboard',
    role: 'Input',
    image: '/hardware/h2.png',
  },
  {
    id: 'hw-lenovo',
    name: 'Lenovo Laptop',
    role: 'Secondary Machine',
    image: '/hardware/h3.png',
  },
  {
    id: 'hw-oppo',
    name: 'OPPO Tablet',
    role: 'Tablet Testing',
    image: '/hardware/h4.png',
  },
  {
    id: 'hw-vivo',
    name: 'vivo Smartphone',
    role: 'Mobile Testing',
    image: '/hardware/h5.png',
  },
  {
    id: 'hw-mic',
    name: 'TNW K18 USB Condenser Microphone',
    role: 'Audio Input',
    image: '/hardware/h8.png',
  },
  {
    id: 'hw-headset',
    name: 'Onikuma X15 Pro Gaming Headset',
    role: 'Audio Output',
    image: '/hardware/h9.png',
  },
  {
    id: 'hw-webcam',
    name: 'ANSEN 2K 1080P HD USB Web Camera',
    role: 'Video & Calls',
    image: '/hardware/h10.png',
  },
]

export interface MethodologyItem {
  id: string
  index: string
  cadence: string
  name: string
  description: string
  practices: string[]
}

export const CRAFT_METHODOLOGIES: MethodologyItem[] = [
  {
    id: 'agile',
    index: '01',
    cadence: 'Iterative',
    name: 'Agile',
    description:
      'Short sprint cycles with continuous shipping, fast feedback loops, and adaptable scope as product requirements evolve.',
    practices: ['Sprints', 'Incremental Delivery', 'Backlog Triage'],
  },
  {
    id: 'rad',
    index: '02',
    cadence: 'Prototyping',
    name: 'RAD',
    description:
      'Rapid Application Development focused on working UI prototypes, quick stakeholder validation, and modular component reuse.',
    practices: ['Rapid Prototypes', 'Tight Feedback', 'Modular Reuse'],
  },
  {
    id: 'waterfall',
    index: '03',
    cadence: 'Sequential',
    name: 'Waterfall',
    description:
      'Structured phase-by-phase execution suited for fixed-scope systems, formal documentation, and hardware-software sign-offs.',
    practices: ['Requirements', 'System Design', 'Verification'],
  },
]
