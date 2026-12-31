export type ProjectCategory = 'fullstack' | 'systems' | 'web' | 'ai';

export interface ProjectItem {
  id: string;
  index: string;
  label: string;
  date: string;
  role: string;
  title: string;
  description: string;
  challenge: string;
  solution: string[];
  tags: string[];
  categories: ProjectCategory[];
  githubUrl: string;
  liveUrl?: string;
}

export interface ArchitectureNode {
  id: 'client' | 'gateway' | 'worker' | 'storage';
  step: string;
  title: string;
  protocol: string;
  detailTitle: string;
  detailCopy: string;
}

export interface TimelineEntry {
  date: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface ExpertiseCard {
  id: string;
  number: string;
  title: string;
  summary: string;
  tools: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  focus: string;
  url: string;
}

export interface GuideStop {
  id: string;
  targetSelector: string;
  projectId?: string;
  label: string;
  callout: string;
}

export const PROFILE = {
  name: 'Ashwani Kumar',
  brand: 'ak.folio',
  role: 'Full-Stack & Android Developer',
  email: 'ashwanikumar821098@gmail.com',
  phone: '+91 8210985850',
  phoneHref: 'tel:+918210985850',
  location: 'Jalandhar, India',
  timezone: 'UTC/GMT +5:30',
  resumeUrl: 'https://drive.google.com/file/d/1pFW-1t8Q8CewgJS91vH25Xb3pLMq0x-j/view?usp=sharing',
  githubUrl: 'https://github.com/Ashwani-Kumar-2508',
  linkedinUrl: 'https://www.linkedin.com/in/ashwanikumar2104/',
  xUrl: 'https://x.com/Ashwani_2104',
  leetcodeUrl: 'https://leetcode.com/u/Ashwanikumar2104/'
} as const;

export const LEETCODE_PROFILE = {
  handle: 'Ashwanikumar2104',
  url: 'https://leetcode.com/u/Ashwanikumar2104/',
  totalSolved: 442,
  easySolved: 158,
  mediumSolved: 215,
  hardSolved: 69,
  activeDays: 238,
  maxStreak: 84,
  ranking: '#281,453',
  primaryLanguage: 'Java (389) · SQL (50)',
  highlightBadge: '200 Days Badge 2026'
} as const;

export const KINETIC_TOPICS = [
  'TypeScript',
  'AI tooling & MCP',
  'React & Next.js',
  'Node.js & Express',
  'Yjs CRDT & Socket.IO',
  'Docker Execution Workers',
  'PostgreSQL & MongoDB',
  'Kotlin & Jetpack Compose',
  'FastAPI WebSockets'
];

export const EXPERTISE_CARDS: ExpertiseCard[] = [
  {
    id: 'fullstack-web',
    number: '01',
    title: 'Full-Stack Web Systems',
    summary: 'End-to-end TypeScript and JavaScript applications with SSR/SSG routing, REST APIs, authentication, and payment flows.',
    tools: ['React.js', 'Next.js', 'TypeScript', 'Node.js', 'Express.js']
  },
  {
    id: 'realtime-crdt',
    number: '02',
    title: 'Real-Time & CRDT Architecture',
    summary: 'Conflict-free collaborative state synchronization, WebSocket telemetry streams, and peer media signaling.',
    tools: ['Yjs (CRDT)', 'Socket.IO', 'WebRTC', 'FastAPI WebSockets']
  },
  {
    id: 'backend-infra',
    number: '03',
    title: 'Sandboxed Execution & Data',
    summary: 'Isolated multi-language Docker execution workers, relational and document modeling, and role-based access control.',
    tools: ['Docker', 'PostgreSQL', 'MongoDB', 'JWT & RBAC', 'Linux']
  },
  {
    id: 'ai-tools',
    number: '04',
    title: 'AI Developer Tools',
    summary: 'I contributed to Skillpick, where local semantic search finds skills for a coding task. I built a playground and a CLI view that explains each match.',
    tools: ['Semantic search', 'MCP', 'TypeScript', 'Node.js']
  },
  {
    id: 'testing',
    number: '05',
    title: 'Testing & Reliability',
    summary: 'I test what happens when payments arrive twice, reservations expire or a checkout stops halfway through.',
    tools: ['Vitest', 'Jest', 'Stripe webhooks', 'Git']
  },
  {
    id: 'android-kotlin',
    number: '06',
    title: 'Native Android Development',
    summary: 'Modern declarative Android interfaces and local persistence built with Kotlin, Material 3, and Jetpack Compose.',
    tools: ['Kotlin', 'Jetpack Compose', 'Java', 'Android Studio']
  }
];

export const CODEARENA_PROJECT: ProjectItem = {
  id: 'codearena',
  index: '01 / Flagship System',
  label: 'Full-Stack & Real-Time',
  date: 'Oct 2026',
  role: 'Full-Stack & Systems Engineer',
  title: 'CodeArena',
  description:
    'Real-time collaborative technical interview platform supporting simultaneous conflict-free code editing, Docker-isolated multi-language code execution, three-role RBAC, and event-driven interview replay.',
  challenge:
    'Technical interviews require multiple participants to edit shared files concurrently without overwrites while safely executing untrusted candidate code against hidden test cases.',
  solution: [
    'Paired Monaco Editor with Yjs (CRDT) over Socket.IO for conflict-free collaborative edits, synchronized cursors, and live presence.',
    'Engineered an isolated Docker execution worker enforcing CPU/memory constraints and automated hidden test-case grading.',
    'Implemented 3-role RBAC, JWT authentication, synchronized timers, evaluation scorecards, and event-driven interview replay.'
  ],
  tags: ['Node.js', 'Express.js', 'PostgreSQL', 'Yjs (CRDT)', 'Socket.IO', 'WebRTC', 'Docker', 'Monaco'],
  categories: ['fullstack', 'systems'],
  githubUrl: 'https://github.com/Ashwani-Kumar-2508/CodeArena'
};

export const CODEARENA_NODES: ArchitectureNode[] = [
  {
    id: 'client',
    step: '1. Collaborative Client',
    title: 'Monaco + Yjs CRDT',
    protocol: 'Conflict-Free Editing',
    detailTitle: 'Client Layer: Monaco + Yjs CRDT',
    detailCopy:
      'Maintains conflict-free document state, remote cursor positions, and live candidate/interviewer presence without lock contention.'
  },
  {
    id: 'gateway',
    step: '2. Realtime Gateway',
    title: 'Socket.IO + WebRTC',
    protocol: 'Event & Media Sync',
    detailTitle: 'Realtime Gateway: Socket.IO + WebRTC',
    detailCopy:
      'Broadcasts CRDT document deltas, synchronizes countdown timers across participants, and coordinates peer media signaling.'
  },
  {
    id: 'worker',
    step: '3. Execution Worker',
    title: 'Docker Sandbox',
    protocol: 'Isolated Grading',
    detailTitle: 'Execution Worker: Docker Sandbox',
    detailCopy:
      'Runs candidate submissions across multiple languages inside isolated containers with resource limits and hidden test-case verification.'
  },
  {
    id: 'storage',
    step: '4. Persistence & Auth',
    title: 'PostgreSQL + RBAC',
    protocol: 'JWT & Replay Logs',
    detailTitle: 'Persistence & Auth: PostgreSQL + 3-Role RBAC',
    detailCopy:
      'Stores JWT-authenticated session permissions, structured evaluation scorecards, and event-driven interview replay logs.'
  }
];

export const OTHER_PROJECTS: ProjectItem[] = [
  {
    id: 'skillpick',
    index: '02 / Open Source',
    label: 'AI Developer Tools',
    date: 'Dec 2026',
    role: 'Open-source contributor',
    title: 'Skillpick',
    description: 'Describe a coding task and Skillpick recommends up to three relevant skills from 1,200 public skills and your private collection. Search runs locally.',
    challenge: 'Developers need to understand why a skill fits their task before installing it or connecting it to a coding assistant.',
    solution: [
      'Built a playground with eight example searches and setup commands for seven assistants, including Claude Code and Codex.',
      'Added guided CLI setup and automatic retries for interrupted downloads.',
      'Added plain-text explanations so developers can compare search results in the terminal.'
    ],
    tags: ['TypeScript', 'Node.js', 'Vitest', 'Model Context Protocol (MCP)'],
    categories: ['ai', 'web'],
    githubUrl: 'https://github.com/Piyush01singh/skillpick',
    liveUrl: 'https://skillpick-site.vercel.app/'
  },
  {
    id: 'local-market',
    index: '03 / Full-Stack Commerce',
    label: 'Full-Stack',
    date: '2025 to 2026',
    role: 'Full-Stack Developer',
    title: 'Local Shop Marketplace',
    description:
      'Find shops on a map, compare nearby products and check out across multiple stores. Each merchant manages their own stock and orders.',
    challenge:
      'Local shopkeepers need a single storefront to manage inventory and accept secure online payments while nearby customers discover products by location.',
    solution: [
      'Built REST APIs for inventory management, cart state, wishlist, and order tracking with Node.js, Express.js, and MongoDB.',
      'Integrated Firebase authentication, role-based merchant/buyer permissions, and multi-image Cloudinary uploads.',
      'Added Stripe checkout integration and deployed the live React + Vite frontend on Vercel.'
    ],
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Firebase', 'Stripe'],
    categories: ['fullstack', 'web'],
    githubUrl: 'https://github.com/Ashwani-Kumar-2508/local-Market',
    liveUrl: 'https://localshopfront.vercel.app/'
  },
  {
    id: 'opspulse',
    index: '04 / Telemetry',
    label: 'Systems & Real-Time',
    date: 'Feb 2026',
    role: 'Backend & UI Developer',
    title: 'RealTime Process Monitor (OpsPulse)',
    description:
      'Live system telemetry dashboard streaming active processes, CPU load, and memory usage over FastAPI WebSockets to a multi-view frontend monitor.',
    challenge:
      'Standard polling creates lag and unnecessary network overhead when inspecting rapidly changing OS process metrics.',
    solution: [
      'Implemented a Python FastAPI WebSocket server streaming live CPU, memory, and process metrics.',
      'Designed a multi-page frontend dashboard updating active resource views cleanly in real time.'
    ],
    tags: ['Python', 'FastAPI', 'WebSockets', 'JavaScript'],
    categories: ['systems'],
    githubUrl: 'https://github.com/Ashwani-Kumar-2508/RealTime-Process-Monitor'
  },
  {
    id: 'flowguard',
    index: '05 / Monitoring',
    label: 'Full-Stack',
    date: 'Dec 2025',
    role: 'Full-Stack Developer',
    title: 'FlowGuard',
    description:
      'Water management and flow metering system with automated stream changeover tracking built on React, Node.js, and MongoDB.',
    challenge:
      'Monitoring multi-stream flow telemetry and recording automatic changeover states reliably across backend and UI.',
    solution: [
      'Built Express + MongoDB backend endpoints to store and expose flow state transitions.',
      'Implemented React + Tailwind monitoring views for live stream status and changeover inspection.'
    ],
    tags: ['React.js', 'Node.js', 'MongoDB', 'Tailwind CSS'],
    categories: ['fullstack', 'web'],
    githubUrl: 'https://github.com/Ashwani-Kumar-2508/FlowGuard'
  },
  {
    id: 'unigather',
    index: '06 / Campus Web App',
    label: 'Web',
    date: '2025',
    role: 'Web Developer',
    title: 'UniGather',
    description:
      'Localized campus event calendar built for university student discovery using PHP, MySQL PDO, Tailwind CSS, and JavaScript.',
    challenge:
      'University announcements are fragmented across chats, making campus events easy for students to miss.',
    solution: [
      'Built structured event listings and parameterized database queries with PHP and MySQL PDO.',
      'Styled a responsive event calendar interface using Tailwind CSS and interactive JavaScript filters.'
    ],
    tags: ['PHP', 'MySQL', 'Tailwind CSS', 'JavaScript'],
    categories: ['web'],
    githubUrl: 'https://github.com/Gomit-Dev/UniGather'
  }
];

export const TIMELINE: TimelineEntry[] = [
  {
    date: 'Jul 2025 to Aug 2025',
    title: 'Full-Stack Web Development Training',
    subtitle: 'CSE Pathshala',
    description:
      'Completed 35+ hours of live training covering Angular and Next.js, including server-side rendering (SSR), static site generation (SSG), file-based routing, and Next.js API routes.'
  },
  {
    date: 'Aug 2023 to Present',
    title: 'B.Tech in Computer Science & Engineering',
    subtitle: 'Lovely Professional University',
    description:
      'Phagwara, Punjab. Core coursework in data structures, operating systems, computer networks, and object-oriented software engineering.'
  },
  {
    date: 'Finalist · 500+ Participants',
    title: 'ByteBash Coding Hackathon',
    subtitle: 'Lovely Professional University',
    description:
      'Selected as a finalist out of 500+ competing participants.'
  }
];

export const FAV_TOOLS = [
  'TypeScript',
  'React',
  'Next.js',
  'Node.js',
  'Docker',
  'PostgreSQL',
  'Kotlin',
  'Git'
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Full Stack Web Development: Angular and Next.js',
    issuer: 'CSE Pathshala',
    date: 'Aug 2025',
    focus: 'SSR, SSG, Next.js API routes, and Angular architecture',
    url: 'https://drive.google.com/file/d/1E10Hc5isPW39xohH5wMukqDwmSbAPOGH/view?usp=drive_link'
  },
  {
    title: 'Cloud Computing',
    issuer: 'NPTEL',
    date: 'Apr 2025',
    focus: 'Virtualization, distributed cloud models, and orchestration',
    url: 'https://drive.google.com/file/d/1-WJOkLlxz5vU91STUcJiEuD8n1YKG7BG/view?usp=drive_link'
  },
  {
    title: 'Fundamentals of Computer Networks',
    issuer: 'Coursera',
    date: 'Aug 2024',
    focus: 'TCP/IP protocols, routing, DNS, and transport layers',
    url: 'https://drive.google.com/file/d/1v4D5-VaqdoLq-goOiJNDlJIJIa1-hjfH/view?usp=drive_link'
  },
  {
    title: 'Hardware and Operating Systems',
    issuer: 'Coursera',
    date: 'Verified',
    focus: 'Process scheduling, memory management, and architecture',
    url: 'https://drive.google.com/file/d/1CkJMVIybGk2saVvC6nhaydiLvsJH2sCe/view?usp=sharing'
  },
  {
    title: 'MongoDB',
    issuer: 'Course Certificate',
    date: 'Verified',
    focus: 'Document modeling, indexing, and aggregation pipelines',
    url: 'https://drive.google.com/file/d/1v_QTtPcVk9K46KP7arv3xWwRVmgCTCHn/view?usp=sharing'
  }
];

export const GUIDE_STOPS: GuideStop[] = [
  {
    id: 'home',
    targetSelector: '#home',
    label: 'Intro: Ashwani Kumar',
    callout: 'I am AK-01, Ashwani\'s flight guide. Follow the line down from Intro to About Me, Expertise, Work, and Contact.'
  },
  {
    id: 'about',
    targetSelector: '#about',
    label: 'About Me & LPU',
    callout: 'B.Tech CSE at LPU, 442 LeetCode problems solved (Java & SQL), 35+ hours Next.js/Angular training, and ByteBash finalist.'
  },
  {
    id: 'expertise',
    targetSelector: '#expertise',
    label: 'Technical Expertise',
    callout: 'Explore web development, real-time collaboration, backend systems, AI tools, testing and Android.'
  },
  {
    id: 'project-codearena',
    targetSelector: '#project-codearena',
    projectId: 'codearena',
    label: '01 / CodeArena',
    callout: 'Flagship build: real-time collaborative interview editor using Yjs CRDT, Socket.IO, WebRTC, and Docker execution sandboxes.'
  },
  {
    id: 'project-skillpick',
    targetSelector: '#project-skillpick',
    projectId: 'skillpick',
    label: '02 / Skillpick',
    callout: 'Try my Skillpick playground to see how local search matches a coding task to relevant AI skills.'
  },
  {
    id: 'project-local-market',
    targetSelector: '#project-local-market',
    projectId: 'local-market',
    label: '03 / Local Shop Marketplace',
    callout: 'Full-stack commerce app with geo-discovery, inventory/cart APIs, Firebase Auth, RBAC, and live Stripe checkout.'
  },
  {
    id: 'project-opspulse',
    targetSelector: '#project-opspulse',
    projectId: 'opspulse',
    label: '04 / OpsPulse Monitor',
    callout: 'Live system telemetry dashboard streaming CPU, memory, and process lists over FastAPI WebSockets.'
  },
  {
    id: 'project-flowguard',
    targetSelector: '#project-flowguard',
    projectId: 'flowguard',
    label: '05 / FlowGuard',
    callout: 'Water flow monitoring and automated stream changeover tracker built on React, Node.js, and MongoDB.'
  },
  {
    id: 'project-unigather',
    targetSelector: '#project-unigather',
    projectId: 'unigather',
    label: '06 / UniGather',
    callout: 'Campus event discovery calendar built with PHP, MySQL PDO, Tailwind CSS, and JavaScript.'
  },
  {
    id: 'credentials',
    targetSelector: '#credentials',
    label: 'Top 5 Credentials',
    callout: 'Curated down to the 5 strongest credentials across full-stack web, cloud, networking, OS, and databases.'
  },
  {
    id: 'contact',
    targetSelector: '#contact',
    label: 'Let\'s Work Together',
    callout: 'Final stop. Send a message straight to Ashwani\'s inbox or copy his email in one click.'
  }
];

export const MORE_PROJECTS: {
  repo: string;
  title: string;
  summary: string;
  category: ProjectCategory;
  site?: string;
}[] = [
  {
    repo: 'Nexus_Agent', title: 'Maya by Aayvu Labs', category: 'ai',
    summary: 'A Windows 11 voice assistant that opens apps and organizes files with spoken commands in English or Hinglish.',
    site: 'https://maya.aayvulabs.com/windows'
  },
  {
    repo: 'API-Station', title: 'API Station', category: 'web',
    summary: 'Search for recipes, books and TV shows or check city forecasts from a single React app backed by public APIs.'
  },
];
