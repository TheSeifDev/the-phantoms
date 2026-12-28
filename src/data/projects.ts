export type WorkType = "Web" | "App" | "SaaS" | "Product";

export interface Project {
  slug: string;
  title: string;
  types: WorkType[];
  year: string;
  tagline: string;
  summary: string;
  role: string;
  status: string;
  stack: string[];
  url?: string;
  repo?: string;
  cover?: string; // public path, optional
  hue: [string, string]; // gradient fallback
  flagship?: boolean;
  locked?: boolean;
  challenge: string;
  solution: string;
  highlights: string[];
}

export const projects: Project[] = [
  {
    slug: "rafiq",
    title: "RAFIQ",
    types: ["App", "SaaS"],
    year: "2025 — now",
    tagline: "A local-first Arabic AI companion that remembers, so you can just live.",
    summary:
      "An assistive companion for people living with memory loss — natural Arabic conversation, medication and appointment reminders, a caregiver app and a web dashboard. Conversation, memory and reminders keep working offline.",
    role: "Product, AI, full-stack, mobile, brand",
    status: "Graduation · Live prototype",
    stack: ["Electron", "React", "TypeScript", "Fastify", "SQLite", "MQTT", "RAG", "Expo"],
    url: "https://rafiq.theseif.com",
    repo: "https://github.com/TheSeifDev/rafiq-system",
    cover: "/work/rafiq.webp",
    hue: ["#E10D0D", "#050505"],
    flagship: true,
    challenge:
      "Memory loss takes away names, appointments and routines — and leaves families unable to be present every hour. The product has to be patient, honest about what it doesn't know, and private by default.",
    solution:
      "RAFIQ runs the language model, speech and memory on a small workstation in the home. A caregiver app and dashboard read from the same local source of truth, so the family sees one accurate picture instead of two.",
    highlights: [
      "Arabic-first, Egyptian-dialect aware conversation",
      "Reminders with logged delivery results",
      "User-triggered SOS chain that never over-promises",
      "Local-first architecture: keeps working with the internet cut",
    ],
  },
  {
    slug: "omni",
    title: "OMNI",
    types: ["App"],
    year: "2026",
    tagline: "An open-source desktop biped robot trained in simulation, built for the real world.",
    summary:
      "A compact 25 cm open-source biped robot trained with reinforcement learning (sim2real) — playable in a live browser digital twin and deployed straight to physical servos, IMU, camera and onboard compute.",
    role: "Robotics, RL simulation, embedded, CAD, 3D",
    status: "Under Construction",
    stack: ["MuJoCo", "PyTorch RL", "ONNX", "Three.js", "ESP32", "Python", "C++", "MQTT"],
    cover: "/work/omni-swarm.webp",
    hue: ["#7A0606", "#050505"],
    flagship: true,
    locked: true,
    challenge:
      "Real-world legged robotics is usually locked behind expensive closed hardware. We wanted an open, desk-sized biped you can train in physics simulation and deploy straight onto real motors.",
    solution:
      "A unified sim2real pipeline: locomotion and expressive behaviors are trained in MuJoCo, exported as lightweight 50 Hz ONNX policies, previewed in a live WebGL digital twin, and flashed onto modular hardware.",
    highlights: [
      "Sim2real RL pipeline: train in MuJoCo, deploy straight to hardware",
      "50 Hz onboard policy loop with dual IMU, camera & LiDAR sensing",
      "Modular open-source shell colourways, CAD and retrainable policies",
      "Interactive browser 3D digital twin for testing moves before flashing",
    ],
  },
  {
    slug: "phantoms-ops",
    title: "PHANTOMS Ops",
    types: ["SaaS", "Web", "App"],
    year: "2026",
    tagline: "The operations platform that runs the team itself.",
    summary:
      "Task assignment, member evaluations, performance ranking, push and WhatsApp notifications and an AI operations copilot — web, PWA and Android.",
    role: "Architecture, full-stack, UX",
    status: "In production",
    stack: [
      "React 19",
      "TypeScript",
      "Vite",
      "Tailwind v4",
      "Supabase",
      "Zustand",
      "TanStack Query",
      "Capacitor",
    ],
    repo: "https://github.com/TheSeifDev/dashboard-phantoms",
    hue: ["#E10D0D", "#121216"],
    challenge:
      "A 25-person distributed team needs one place to assign work, review it fairly and see who is available — without spreadsheets and chat threads.",
    solution:
      "A Supabase-backed platform with row-level security, invitation-only member auth, verified device sessions, a ranked leaderboard and a copilot that must ask before any destructive action.",
    highlights: [
      "Row-level security and audited admin RPCs",
      "Persisted Arabic / English with RTL / LTR",
      "Contribution heatmap from real task approvals",
      "AI copilot with explicit confirmation on deletions",
    ],
  },
  {
    slug: "it-sum",
    title: "IT-SUM",
    types: ["Web"],
    year: "2026",
    tagline: "A learning platform and content hub for IT students.",
    summary:
      "Content delivery, quizzes, academic management and admin dashboards for IT students — built on a typed Next.js + NestJS stack.",
    role: "Full-stack, UI",
    status: "Live",
    stack: ["Next.js", "NestJS", "PostgreSQL", "Supabase", "Prisma"],
    url: "https://it-sum-seven.vercel.app/",
    cover: "/work/it-sum.webp",
    hue: ["#7A0606", "#0d0d10"],
    challenge:
      "Course material, quizzes and results lived in scattered chats and files, with no way for staff to see progress.",
    solution:
      "A single platform with structured content, graded quizzes, student accounts and an admin layer — typed end-to-end so changes stay safe.",
    highlights: ["Quizzes and academic management", "Admin dashboards", "Typed API contracts"],
  },
  {
    slug: "trackup",
    title: "TrackUp",
    types: ["SaaS", "Web"],
    year: "2026",
    tagline: "Turn videos into actionable insights.",
    summary:
      "Video intelligence and playback analytics — real viewing sessions, scoped team access and provider-aware evidence.",
    role: "Product, full-stack",
    status: "Live",
    stack: ["Next.js", "React", "TypeScript", "Supabase"],
    url: "https://trakeup.vercel.app/",
    repo: "https://github.com/TheSeifDev/traking",
    cover: "/work/trackup.webp",
    hue: ["#8B8B93", "#050505"],
    challenge:
      "Teams publish video but can't see how it's actually watched, or share that evidence safely.",
    solution:
      "Playback sessions are captured, scoped per team and presented as clear, provider-aware insight.",
    highlights: [
      "Real viewing sessions",
      "Scoped team access",
      "Provider-aware evidence",
    ],
  },
  {
    slug: "nabd-masr",
    title: "Nabd Masr",
    types: ["Web"],
    year: "2026",
    tagline: "Connecting blood donors with recipients in real time.",
    summary:
      "A community healthcare platform that matches donors with recipients as requests happen.",
    role: "Full-stack, UX",
    status: "Private preview",
    stack: ["Next.js", "React", "Prisma", "MySQL"],
    cover: "/work/nabd-masr.jpg",
    hue: ["#E10D0D", "#140505"],
    challenge:
      "Urgent blood requests travel through social posts — slowly and without verification.",
    solution: "Structured requests, real-time matching and a clear donor journey.",
    highlights: ["Real-time matching", "Donor and recipient flows", "Prisma + MySQL data model"],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export interface ServiceLane {
  n: string;
  key: WorkType;
  id: string;
  title: string;
  ar: string;
  promise: string;
  line: string;
  deliverables: string[];
  timeline: string;
  fit: string;
  stack: string[];
  jp: string;
  hue: [string, string];
}

export const services: ServiceLane[] = [
  {
    n: "01",
    id: "software-web",
    key: "Web",
    title: "Software & Web",
    ar: "برمجيات ومواقع ومنصات",
    promise: "Make the first click feel inevitable.",
    line: "Production web platforms, typed backend services, interactive 3D/WebGL sites, and admin consoles built to load fast and scale cleanly.",
    deliverables: [
      "Typed full-stack architecture & API contracts",
      "Responsive UI system with GSAP & WebGL motion",
      "PostgreSQL / Prisma data models & auth",
      "SEO, accessibility and Core Web Vitals pass",
    ],
    timeline: "4–8 weeks",
    fit: "Teams launching a production platform, SaaS web surface, or high-craft brand experience.",
    stack: ["Next.js", "TypeScript", "NestJS", "GSAP", "Three.js", "PostgreSQL"],
    jp: "網",
    hue: ["#E10D0D", "#050505"],
  },
  {
    n: "02",
    id: "apps",
    key: "App",
    title: "Mobile & Desktop Apps",
    ar: "تطبيقات موبايل وديسكتوب",
    promise: "Put the product in people’s hands.",
    line: "Cross-platform mobile and desktop applications — offline-first when connectivity drops, native-feeling on every interaction.",
    deliverables: [
      "User flows and interactive prototypes",
      "iOS & Android via React Native / Expo",
      "Desktop apps with Electron & local SQLite sync",
      "Store-ready QA, push notifications & release pipeline",
    ],
    timeline: "8–14 weeks",
    fit: "Founders and operators who need mobile or desktop workflows that survive real-world conditions.",
    stack: ["React Native", "Expo", "Electron", "SQLite", "Capacitor"],
    jp: "器",
    hue: ["#7A0606", "#050505"],
  },
  {
    n: "03",
    id: "ai-systems",
    key: "SaaS",
    title: "AI Systems & Agents",
    ar: "ذكاء اصطناعي ووكلاء أذكياء",
    promise: "Intelligence grounded in your data, not hype.",
    line: "Local-first and cloud AI pipelines, Arabic/English voice interfaces, tool-calling agents, and grounded RAG workflows with honest guardrails.",
    deliverables: [
      "Grounded RAG & private document retrieval",
      "Tool-calling agents with typed output schemas",
      "Arabic & English voice pipelines (local or cloud)",
      "Evaluation harness, latency & cost guardrails",
    ],
    timeline: "6–12 weeks",
    fit: "Products adding dependable AI assistants, private knowledge retrieval, or edge inference.",
    stack: ["Python", "FastAPI", "RAG", "Local LLMs", "ONNX", "Voice"],
    jp: "智",
    hue: ["#E10D0D", "#050505"],
  },
  {
    n: "04",
    id: "iot-hardware",
    key: "App",
    title: "IoT & Hardware",
    ar: "هاردوير وإنترنت الأشياء",
    promise: "Where clean code meets the physical room.",
    line: "Embedded firmware, ESP32/STM32 sensor nodes, custom PCB prototyping, and browser digital twins talking over one observable protocol.",
    deliverables: [
      "ESP32 / STM32 embedded C/C++ firmware",
      "Encrypted MQTT & BLE telemetry backbones",
      "Signed OTA updates & fleet control dashboards",
      "Browser 3D simulation & digital twin labs",
    ],
    timeline: "8–16 weeks",
    fit: "Hardware, robotics, and smart-environment builds uniting firmware and cloud control.",
    stack: ["ESP32", "STM32", "C/C++", "MQTT TLS", "Custom PCB", "Three.js"],
    jp: "機",
    hue: ["#7A0606", "#050505"],
  },
  {
    n: "05",
    id: "systems-security-tools",
    key: "SaaS",
    title: "Systems, Security & Tools",
    ar: "أنظمة، أمن سيبراني، وأدوات",
    promise: "Hardened foundations and custom tools built to last.",
    line: "Multi-tenant SaaS infrastructure, zero-trust auth and row-level security, hardened Linux deploys, and bespoke internal consoles & CLIs.",
    deliverables: [
      "Zero-trust RBAC, RLS & security hardening pass",
      "Hardened Linux, Docker & observable CI/CD",
      "Custom internal ops portals & developer CLIs",
      "SDKs, automation webhooks & audit trails",
    ],
    timeline: "4–12 weeks",
    fit: "Growing teams that need secure multi-tenant architecture or custom operational tooling.",
    stack: ["Rust", "Linux", "Docker", "Supabase RLS", "Neon", "Custom CLIs"],
    jp: "基",
    hue: ["#8B8B93", "#050505"],
  },
];

export interface Member {
  id: string;
  slug: string;
  name: string;
  role: string;
  squad: string;
  handle: string;
  bio: string;
  link?: string;
  linkLabel?: string;
  lead?: boolean;
  placeholder?: boolean;
}

// Add real members here. Drop a photo at public/team/<slug>.webp (or .jpg/.png)
// and it is picked up automatically — no code changes needed.
export const members: Member[] = [
  {
    id: "PH-001",
    slug: "seif-ayman",
    name: "Seif Ayman",
    role: "Founder & Technical Lead",
    squad: "Platform",
    handle: "@theseif",
    bio: "Defines architecture, API conventions and standards across web, desktop, AI, security and IoT work. Full-stack from schema to interface.",
    link: "https://theseif.com",
    linkLabel: "theseif.com",
    lead: true,
  },
  { id: "PH-002", slug: "phantom-02", name: "Phantom 02", role: "Frontend & Motion", squad: "Web", handle: "@phantom_02", bio: "Interfaces, motion systems and design engineering.", placeholder: true },
  { id: "PH-003", slug: "phantom-03", name: "Phantom 03", role: "Mobile Engineer", squad: "Apps", handle: "@phantom_03", bio: "Expo and React Native, offline-first mobile.", placeholder: true },
  { id: "PH-004", slug: "phantom-04", name: "Phantom 04", role: "Embedded & IoT", squad: "Hardware", handle: "@phantom_04", bio: "ESP32, sensors and MQTT — where code meets the room.", placeholder: true },
  { id: "PH-005", slug: "phantom-05", name: "Phantom 05", role: "UI / UX Designer", squad: "Design", handle: "@phantom_05", bio: "Brand, product design and prototypes.", placeholder: true },
  { id: "PH-006", slug: "phantom-06", name: "Phantom 06", role: "Security Engineer", squad: "Platform", handle: "@phantom_06", bio: "Auth, hardening and secure-by-default architecture.", placeholder: true },
  { id: "PH-007", slug: "phantom-07", name: "Phantom 07", role: "Backend Engineer", squad: "Platform", handle: "@phantom_07", bio: "APIs, databases and the plumbing that keeps it up.", placeholder: true },
  { id: "PH-008", slug: "phantom-08", name: "Phantom 08", role: "Product Engineer", squad: "Web", handle: "@phantom_08", bio: "Turns product questions into fast, thoughtful web flows.", placeholder: true },
  { id: "PH-009", slug: "phantom-09", name: "Phantom 09", role: "React Native Engineer", squad: "Apps", handle: "@phantom_09", bio: "Builds mobile surfaces that feel native from the first tap.", placeholder: true },
  { id: "PH-010", slug: "phantom-10", name: "Phantom 10", role: "ML Engineer", squad: "AI & Data", handle: "@phantom_10", bio: "Models, evaluation and useful intelligence over hype.", placeholder: true },
  { id: "PH-011", slug: "phantom-11", name: "Phantom 11", role: "Hardware Systems", squad: "Hardware", handle: "@phantom_11", bio: "Prototypes circuits and keeps signals honest.", placeholder: true },
  { id: "PH-012", slug: "phantom-12", name: "Phantom 12", role: "Brand Designer", squad: "Design", handle: "@phantom_12", bio: "Makes identity systems feel clear, sharp and alive.", placeholder: true },
  { id: "PH-013", slug: "phantom-13", name: "Phantom 13", role: "DevOps Engineer", squad: "Platform", handle: "@phantom_13", bio: "Reliable releases, readable infrastructure and calm incidents.", placeholder: true },
  { id: "PH-014", slug: "phantom-14", name: "Phantom 14", role: "Creative Developer", squad: "Web", handle: "@phantom_14", bio: "Makes the browser feel like a place worth visiting.", placeholder: true },
  { id: "PH-015", slug: "phantom-15", name: "Phantom 15", role: "Desktop App Engineer", squad: "Apps", handle: "@phantom_15", bio: "Electron, sync and tools that keep teams moving.", placeholder: true },
  { id: "PH-016", slug: "phantom-16", name: "Phantom 16", role: "Data Engineer", squad: "AI & Data", handle: "@phantom_16", bio: "Pipelines and data contracts behind dependable products.", placeholder: true },
  { id: "PH-017", slug: "phantom-17", name: "Phantom 17", role: "Robotics Engineer", squad: "Hardware", handle: "@phantom_17", bio: "Coordinates machines, movement and the messy real world.", placeholder: true },
  { id: "PH-018", slug: "phantom-18", name: "Phantom 18", role: "Product Designer", squad: "Design", handle: "@phantom_18", bio: "Maps complex systems into interfaces people understand.", placeholder: true },
  { id: "PH-019", slug: "phantom-19", name: "Phantom 19", role: "API Architect", squad: "Platform", handle: "@phantom_19", bio: "Designs boundaries that stay useful as products grow.", placeholder: true },
  { id: "PH-020", slug: "phantom-20", name: "Phantom 20", role: "Full-stack Engineer", squad: "Web", handle: "@phantom_20", bio: "Comfortable wherever the feature needs to land.", placeholder: true },
  { id: "PH-021", slug: "phantom-21", name: "Phantom 21", role: "Mobile Product Engineer", squad: "Apps", handle: "@phantom_21", bio: "Ships considerate flows for small screens and real life.", placeholder: true },
  { id: "PH-022", slug: "phantom-22", name: "Phantom 22", role: "NLP Researcher", squad: "AI & Data", handle: "@phantom_22", bio: "Language systems with careful prompts and clearer limits.", placeholder: true },
  { id: "PH-023", slug: "phantom-23", name: "Phantom 23", role: "IoT Engineer", squad: "Hardware", handle: "@phantom_23", bio: "Connects devices, sensors and software into one rhythm.", placeholder: true },
  { id: "PH-024", slug: "phantom-24", name: "Phantom 24", role: "Interaction Designer", squad: "Design", handle: "@phantom_24", bio: "Details, states and motion that make products feel human.", placeholder: true },
  { id: "PH-025", slug: "phantom-25", name: "Phantom 25", role: "Cloud Engineer", squad: "Platform", handle: "@phantom_25", bio: "Keeps deployments fast, observable and boring in the best way.", placeholder: true },
  { id: "PH-026", slug: "phantom-26", name: "Phantom 26", role: "Web Engineer", squad: "Web", handle: "@phantom_26", bio: "Typed systems and careful UI from edge to database.", placeholder: true },
  { id: "PH-027", slug: "phantom-27", name: "Phantom 27", role: "QA & Release Engineer", squad: "Apps", handle: "@phantom_27", bio: "Finds the edge cases before they find the users.", placeholder: true },
  { id: "PH-028", slug: "phantom-28", name: "Phantom 28", role: "AI Product Engineer", squad: "AI & Data", handle: "@phantom_28", bio: "Turns models into features people can actually trust.", placeholder: true },
  { id: "PH-029", slug: "phantom-29", name: "Phantom 29", role: "Firmware Engineer", squad: "Hardware", handle: "@phantom_29", bio: "Low-level thinking for high-level product moments.", placeholder: true },
  { id: "PH-030", slug: "phantom-30", name: "Phantom 30", role: "Visual Designer", squad: "Design", handle: "@phantom_30", bio: "Shapes the visual language from first sketch to final screen.", placeholder: true },
  { id: "PH-031", slug: "phantom-31", name: "Phantom 31", role: "Systems Engineer", squad: "Platform", handle: "@phantom_31", bio: "Makes the invisible architecture legible and resilient.", placeholder: true },
  { id: "PH-032", slug: "phantom-32", name: "Phantom 32", role: "Accessibility Engineer", squad: "Web", handle: "@phantom_32", bio: "Builds interfaces that welcome more people by default.", placeholder: true },
  { id: "PH-033", slug: "phantom-33", name: "Phantom 33", role: "Data Visualisation Engineer", squad: "AI & Data", handle: "@phantom_33", bio: "Finds the signal and gives it a shape worth reading.", placeholder: true },
  { id: "PH-034", slug: "phantom-34", name: "Phantom 34", role: "Technical Writer", squad: "Platform", handle: "@phantom_34", bio: "Makes complex systems clear enough to share and extend.", placeholder: true },
  { id: "PH-035", slug: "phantom-35", name: "Phantom 35", role: "Technical Writer", squad: "Platform", handle: "@phantom_35", bio: "Makes complex systems clear enough to share and extend.", placeholder: true },
];

export const squads = [
  { name: "Web", note: "Sites, platforms, motion" },
  { name: "Apps", note: "Mobile & desktop" },
  { name: "AI & Data", note: "LLMs, RAG, voice" },
  { name: "Hardware", note: "ESP32, IoT, robotics" },
  { name: "Design", note: "Brand & product" },
  { name: "Platform", note: "Architecture & security" },
];
