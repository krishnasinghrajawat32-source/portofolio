export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface SkillItem {
  id: string;
  name: string;
  category: "Frontend" | "Backend" | "Database" | "Tools" | "Additional";
  badge?: string;
  isPrimary?: boolean;
  isLearning?: boolean;
  description: string;
  howIUseIt: string;
  nodeColor: string;
}

export interface SkillGroup {
  category: SkillItem["category"];
  subtitle: string;
  items: SkillItem[];
}

export interface ApnaGharStage {
  stage: number;
  id:
    | "intro"
    | "problem-solution"
    | "features"
    | "architecture"
    | "experience"
    | "presentation";
  label: string;
  eyebrow: string;
  title: string;
  summary: string;
  bullets: string[];
  accentBadge: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "skills", label: "Tech Stack", href: "#skills" },
  { id: "projects", label: "Apna Ghar", href: "#projects" },
  { id: "education", label: "Education", href: "#education" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export const PERSONAL_INFO = {
  firstName: "Krishna",
  lastName: "Singh",
  fullName: "Krishna Singh",
  title: "Full Stack Developer — Backend Focused",
  degree: "B.Tech — Information Technology",
  university: "Amity University, Gwalior",
  educationStatus: "Currently Pursuing",
  heroTagline: "BUILD. INNOVATE. GROW.",
  portfolioTagline: "BUILD. INNOVATE. GROW.",
  email: "krishnasinghrajawat32@gmail.com",
  phone: "+91 7525072679",
  phoneHref: "tel:+917525072679",
  githubUrl: "https://github.com/krishnasinghrajawat32-source",
  githubLabel: "github.com/krishnasinghrajawat32-source",
  linkedinUrl: "https://linkedin.com/in/krishna-singh-95583b396/",
  linkedinLabel: "linkedin.com/in/krishna-singh-95583b396/",
  summary:
    "I am Krishna Singh, a Full Stack Developer with a backend-focused approach. I enjoy building real-world applications, solving problems and developing scalable web solutions using modern technologies.",
} as const;

export const ABOUT_CONTENT = {
  statement:
    "I am Krishna Singh, a Full Stack Developer with a backend-focused approach. I enjoy building real-world applications, solving problems and developing scalable web solutions using modern technologies.",
  pillars: [
    {
      index: "01",
      title: "Full Stack Development",
      detail:
        "Connecting modern React and Next.js interfaces directly with structured backend services and end-to-end user workflows.",
    },
    {
      index: "02",
      title: "Backend Development",
      detail:
        "Architecting modular NestJS and Node.js APIs, role-based access control, temporary Redis bed holds, and MongoDB data models.",
    },
    {
      index: "03",
      title: "Problem Solving",
      detail:
        "Deconstructing ambiguous real-world problems into dependable data flows, edge-case guards, and clean abstractions.",
    },
    {
      index: "04",
      title: "Clean Code",
      detail:
        "Writing readable, maintainable JavaScript and TypeScript structured so products can scale safely over time.",
    },
    {
      index: "05",
      title: "AI-Assisted Development",
      detail:
        "Leveraging structured prompting and modern AI workflows to iterate rapidly while reviewing every architectural decision.",
    },
  ],
} as const;

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Frontend",
    subtitle: "Core language and modern UI stack",
    items: [
      {
        id: "javascript",
        name: "JavaScript",
        category: "Frontend",
        badge: "Core Language",
        isPrimary: true,
        description:
          "Primary programming language powering both client interfaces and server-side business logic.",
        howIUseIt:
          "Used across full stack workflows for async API integration, validation, state logic, and backend services.",
        nodeColor: "#F5B923",
      },
      {
        id: "react",
        name: "React",
        category: "Frontend",
        badge: "UI Components",
        description:
          "Component-driven library for crafting responsive, interactive user interfaces.",
        howIUseIt:
          "Used to structure modular UI components, form states, search views, and interactive dashboards.",
        nodeColor: "#398BFF",
      },
      {
        id: "nextjs",
        name: "Next.js",
        category: "Frontend",
        badge: "Currently Learning",
        isLearning: true,
        description:
          "React full stack framework with App Router, server rendering, and structured routing.",
        howIUseIt:
          "Actively learning and applying it to power frontend interfaces for Apna Ghar and this 3D portfolio.",
        nodeColor: "#E2E8F0",
      },
    ],
  },
  {
    category: "Backend",
    subtitle: "Server runtime and structured API architecture",
    items: [
      {
        id: "nodejs",
        name: "Node.js",
        category: "Backend",
        badge: "Runtime",
        description:
          "Asynchronous JavaScript runtime for scalable network services and REST APIs.",
        howIUseIt:
          "Runs backend servers, middleware pipelines, authentication flows, and database/cache integrations.",
        nodeColor: "#5FA04E",
      },
      {
        id: "nestjs",
        name: "NestJS",
        category: "Backend",
        badge: "API Framework",
        description:
          "Modular TypeScript-first Node.js framework designed for maintainable enterprise APIs.",
        howIUseIt:
          "Powers Apna Ghar's backend modules—controllers, services, guards, role workflows, and REST endpoints.",
        nodeColor: "#E0234E",
      },
    ],
  },
  {
    category: "Database",
    subtitle: "Persistence and document modeling",
    items: [
      {
        id: "mongodb",
        name: "MongoDB",
        category: "Database",
        badge: "Document Store",
        description:
          "Flexible document database ideal for evolving product schemas and geo/text queries.",
        howIUseIt:
          "Models properties, PG/hostel listings, mess plans, bookings, verification records, and multi-role users.",
        nodeColor: "#47A248",
      },
    ],
  },
  {
    category: "Tools",
    subtitle: "Version control and API verification",
    items: [
      {
        id: "git",
        name: "Git",
        category: "Tools",
        badge: "Version Control",
        description:
          "Distributed version control system for tracking code history and branch workflows.",
        howIUseIt:
          "Manages feature branches, clean commits, and repository sync across frontend and backend builds.",
        nodeColor: "#F05032",
      },
      {
        id: "postman",
        name: "Postman",
        category: "Tools",
        badge: "API Testing",
        description:
          "API client for inspecting requests, payloads, authentication headers, and status codes.",
        howIUseIt:
          "Verifies NestJS REST endpoints, role permissions, booking states, and edge-case responses before UI wiring.",
        nodeColor: "#FF6C37",
      },
    ],
  },
  {
    category: "Additional",
    subtitle: "AI productivity and engineering leverage",
    items: [
      {
        id: "ai-prompting",
        name: "AI Prompting",
        category: "Additional",
        badge: "Structured Specs",
        description:
          "Crafting clear technical specifications, constraints, and edge-case instructions for AI tools.",
        howIUseIt:
          "Breaks complex features into structured architecture specs and verification checklists.",
        nodeColor: "#F5B923",
      },
      {
        id: "ai-dev",
        name: "AI-Assisted Development",
        category: "Additional",
        badge: "Workflow Leverage",
        description:
          "Integrating AI coding assistants responsibly into real software development lifecycles.",
        howIUseIt:
          "Accelerates scaffolding, refactoring, and debugging while validating every line for code quality.",
        nodeColor: "#398BFF",
      },
    ],
  },
];

export const FEATURED_PROJECT = {
  name: "Apna Ghar",
  tagline: "Har Shehar Apna Ghar",
  hindiTagline: "हर शहर अपना घर",
  category: "Student Accommodation & Food Discovery Platform",
  description:
    "A student accommodation and food discovery platform helping students relocate smoothly by finding verified PGs, hostels, rooms, flats, and nearby mess facilities.",
  liveUrl: "https://apna-ghar-xgqu.vercel.app",
  repoUrl: "https://github.com/krishnasinghrajawat32-source/Apna-Ghar",
  techStack: ["Next.js", "NestJS", "MongoDB", "Redis", "Node.js", "REST APIs"],
} as const;

export const APNA_GHAR_STAGES: ApnaGharStage[] = [
  {
    stage: 1,
    id: "intro",
    label: "Introduction",
    eyebrow: "Stage 01 / 06 — Project Introduction",
    title: "Apna Ghar — Har Shehar Apna Ghar",
    summary:
      "A centralized platform built to help students moving to a new city discover trustworthy stays and daily mess food in one place.",
    bullets: [
      "Unified student accommodation and nearby mess discovery platform",
      "Clean search-first homepage designed for relocating students",
      "Deployed live and accessible at apna-ghar-xgqu.vercel.app",
    ],
    accentBadge: "Live Platform",
  },
  {
    stage: 2,
    id: "problem-solution",
    label: "Problem & Solution",
    eyebrow: "Stage 02 / 06 — Why It Exists",
    title: "Solving Relocation Friction for Students",
    summary:
      "Students arriving in a new city face fragmented PG brokers, unverified photos, and no reliable way to locate hygienic mess options nearby.",
    bullets: [
      "Problem: Scattered, unverified PG/hostel listings and misleading property photos",
      "Problem: Separate search burden for daily student mess and tiffin options",
      "Solution: Verified stays + nearby mess discovery + transparent scheduling in one flow",
    ],
    accentBadge: "Real-World Need",
  },
  {
    stage: 3,
    id: "features",
    label: "Main Features",
    eyebrow: "Stage 03 / 06 — Core Capabilities",
    title: "Discovery, Trust & Booking Workflows",
    summary:
      "Built around practical student needs—comparing verified stays, exploring nearby mess services, and booking property visits confidently.",
    bullets: [
      "PG, hostel, room, and flat discovery with structured property information",
      "Nearby mess and meal discovery paired around student accommodation",
      "Trust Passport verification, visit scheduling, and booking workflows",
    ],
    accentBadge: "Implemented Features",
  },
  {
    stage: 4,
    id: "architecture",
    label: "Tech Architecture",
    eyebrow: "Stage 04 / 06 — Backend & Stack",
    title: "Scalable Full Stack Architecture",
    summary:
      "Engineered with a clear separation between the Next.js frontend and a modular NestJS + Node.js backend backed by MongoDB and Redis.",
    bullets: [
      "Next.js frontend connected to structured NestJS REST APIs",
      "MongoDB document schemas for listings, mess menus, visits, and users",
      "Redis temporary bed holds and role-based authentication workflows",
    ],
    accentBadge: "Backend Focused",
  },
  {
    stage: 5,
    id: "experience",
    label: "User Experience",
    eyebrow: "Stage 05 / 06 — Multi-Role Platform",
    title: "Designed for Students, Owners & Mess Partners",
    summary:
      "Role-aware workflows keep each participant focused on what matters—from browsing verified rooms to managing beds and meal plans.",
    bullets: [
      "Student flow: Search stays, inspect Trust Passport checks, schedule visits & book",
      "Property Owner flow: Publish verified properties, real photos & room availability",
      "Mess Partner flow: List nearby mess facilities and student meal options",
    ],
    accentBadge: "3 User Roles",
  },
  {
    stage: 6,
    id: "presentation",
    label: "Final Showcase",
    eyebrow: "Stage 06 / 06 — Launch & Links",
    title: "Production-Ready Student Platform",
    summary:
      "Apna Ghar brings together backend reliability, Redis-backed bed holds, trust verification, and clean Next.js presentation into a live deployed product.",
    bullets: [
      "Stack: Next.js • NestJS • MongoDB • Redis • Node.js • REST APIs",
      "Complete scroll-driven end-to-end architecture engineered by Krishna Singh",
      "Explore the live deployment or inspect the source repository below",
    ],
    accentBadge: "Ready to Explore",
  },
];

export const EDUCATION_ENTRY = {
  degree: "B.Tech — Information Technology",
  institution: "Amity University, Gwalior",
  status: "Currently Pursuing",
  location: "Gwalior, India",
  milestones: [
    {
      code: "01",
      title: "Core CS & Problem Solving",
      detail: "Data structures, algorithms, and systematic analytical thinking.",
    },
    {
      code: "02",
      title: "Backend Systems & Databases",
      detail: "API architecture, MongoDB modeling, Redis caching, and authentication flows.",
    },
    {
      code: "03",
      title: "Real-World Product Engineering",
      detail: "Applying classroom theory directly to full stack platforms like Apna Ghar.",
    },
  ],
} as const;

export const APPROACH_PRINCIPLES = [
  {
    index: "01",
    title: "Strong Problem Solving Skills",
    description:
      "Breaking down real-world user problems, constraints, and edge cases before designing endpoints or interfaces.",
  },
  {
    index: "02",
    title: "Clean and Scalable Code",
    description:
      "Structuring NestJS modules, TypeScript types, and React components so systems remain clear as features grow.",
  },
  {
    index: "03",
    title: "Real-World Project Development",
    description:
      "Focusing on practical end-to-end applications like Apna Ghar that solve genuine everyday student challenges.",
  },
  {
    index: "04",
    title: "Continuous Learning",
    description:
      "Continuously building upward from core JavaScript and Node.js into Next.js, NestJS, Redis, and 3D web engineering.",
  },
  {
    index: "05",
    title: "AI-Assisted Development",
    description:
      "Using structured AI prompting and development workflows thoughtfully to accelerate delivery without compromising engineering rigor.",
  },
] as const;

export const CONTACT_INFO = {
  heading: "LET'S BUILD SOMETHING AMAZING.",
  description:
    "Open to backend-focused full stack opportunities, internships, and meaningful product collaborations. Connect directly below.",
} as const;
