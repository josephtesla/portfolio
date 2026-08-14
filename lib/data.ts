export const site = {
  name: "Godwin Joseph",
  firstName: "Godwin",
  lastName: "Joseph",
  role: "Software & AI Engineer",
  location: "United Kingdom",
  email: "godwinjoseph693@gmail.com",
  github: "https://github.com/josephtesla",
  githubHandle: "github.com/josephtesla",
  linkedin: "https://www.linkedin.com/in/josephtesla",
  linkedinHandle: "linkedin.com/in/josephtesla",
  resumePath: "/resume.pdf",
  availability: "Open to opportunities",
} as const;

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Skills", href: "#skills" },
  { label: "Awards", href: "#awards" },
  { label: "Contact", href: "#contact" },
] as const;

export const hero = {
  kicker: "Software & AI Engineer",
  tagline: "Distributed Systems. Infrastructure. Applied AI Engineering.",
  words: ["Distributed", "Systems.", "Infrastructure.", "Applied", "AI", "Engineering."],
  ctaPrimary: { label: "View work", href: "#experience" },
  ctaSecondary: { label: "Get in touch", href: "#contact" },
} as const;

export const about: {
  summary: string;
} = {
  summary:
    "Experienced Software Engineer with 5+ years building backend and infrastructure for software systems in production. Interested in distributed systems, cloud platforms and AI.",
};

export const education = {
  school: "University of Lagos",
  degree: "BSc Computer Science",
  honors: "First Class Honours — CGPA 4.76 / 5.00",
  period: "2018 – 2023",
} as const;

export interface Role {
  company: string;
  role: string;
  period: string;
  location: string;
  url?: string;
  summary: string;
  tech: string[];
}

export const experience: Role[] = [
  {
    company: "Hostelworld Group",
    role: "Senior Software Engineer",
    period: "Nov 2025 — Present",
    location: "Remote · Dublin, Ireland",
    url: "https://www.hostelworld.com",
    summary:
      "Building cloud-native event-driven microservices in Node.js/TypeScript on GCP and Kubernetes that ingest and synchronize 80,000+ travel events a day from Airtable — with idempotent, fault-tolerant delivery. Built the search API serving those events, load-tested to 400 req/sec at 12ms p95, and shipped Terraform changes alongside SRE to keep delivery unblocked.",
    tech: ["Node.js", "TypeScript", "GCP", "Kubernetes", "Terraform", "K6"],
  },
  {
    company: "Pyrate Technologies (Stealth)",
    role: "Software Engineer — Contract",
    period: "Jun 2025 — Nov 2025",
    location: "Remote · US",
    summary:
      "Payments work on a stealth B2B platform — built a Postgres-backed distributed lock to serialize concurrent payout workers, and built features to enhance Stripe payment infrastructure. Also wired GPT-4 into business workflows, mapping natural language to system operations, and led push notifications on AWS SNS.",
    tech: ["Node.js", "PostgreSQL", "Stripe", "OpenAI", "AWS SNS"],
  },
  {
    company: "SQUIRE Technologies",
    role: "Backend Engineer",
    period: "Oct 2023 — Feb 2025",
    location: "Remote · US",
    url: "https://www.getsquire.com",
    summary:
      "Backend engineer on a barbershop management platform processing $1B+ annually and serving 32,000+ customers — optimizing payment processing systems, building Stripe trial onboarding that converted 1,500+ new customers, and a Redis-backed magic-link sign-in that lifted sign-ins by 40%.",
    tech: ["Node.js", "TypeScript", "NestJS", "PostgreSQL", "AWS", "Stripe", "Redis"],
  },
  {
    company: "Breakthrough Ally",
    role: "Lead Engineer — Contract",
    period: "Apr 2023 — Aug 2023",
    location: "Remote · Ontario, Canada",
    summary:
      "Led the rebuild of a workspace booking management platform — migrated the site to an SSR React/Next.js app, architected the frontend around reusable component systems, and built the backend on TypeScript, Node.js and MongoDB. Owned the deployment story end-to-end with AWS and GitHub Actions pipelines.",
    tech: ["React", "Next.js", "TypeScript", "Node.js", "MongoDB", "AWS"],
  },
  {
    company: "Elen Financial Software",
    role: "Backend Software Engineer",
    period: "Jan 2022 — Jun 2023",
    location: "Remote · Cardiff, UK",
    url: "https://elen.co",
    summary:
      "Backend engineer on a fintech CRM serving 1,000+ companies and 10,000+ clients — building event-driven microservices with Node.js, TypeScript and GraphQL, and a Kafka/ksqlDB CQRS feature that cut income-report downloads from 5+ minutes to under 5 seconds. Cut infrastructure costs ~40% moving the test environment to a hosted VM, and expanded the platform to multi-currency payments with Stripe.",
    tech: ["Node.js", "TypeScript", "GraphQL", "Kafka", "ksqlDB", "Stripe", "Docker"],
  },
  {
    company: "iQube Labs",
    role: "Software Engineer",
    period: "Oct 2020 — Jan 2022",
    location: "Lagos, Nigeria",
    summary:
      "Full-stack work across 4+ web and mobile products — REST APIs for a rental marketplace that reached 800+ Google Play downloads, and metrics API latency cut by up to 90% via materialized views and MongoDB indexing. Also architected an in-house intern management app and ran agile process for a 30+ person team.",
    tech: ["Node.js", "Express", "MongoDB"],
  },
];

export interface Project {
  title: string;
  category: string;
  year: string;
  summary: string;
  tech: string[];
  stats?: string[];
  placeholder?: boolean;
}

export const projects: Project[] = [
  {
    title: "Foogle",
    category: "Hybrid Search Engine",
    year: "2026",
    summary:
      "A hybrid search engine indexing 500K+ MS MARCO documents — a custom BM25 algorithm fused with dense vector search (HuggingFace sentence-transformers + pgvector) via Reciprocal Rank Fusion. Deployed on Kubernetes with horizontal autoscaling.",
    tech: ["Python", "FastAPI", "PostgreSQL", "pgvector", "Transformers", "Redis", "K6", "Kubernetes"],
    stats: [
      "38% retrieval improvement over BM25 baseline",
      "MRR@10: 0.27 on MS MARCO",
      "2,400 queries/sec — 26ms p50 / 53ms p99",
    ],
  },
  {
    title: "In progress",
    category: "More projects",
    year: "—",
    summary: "More shipped work is being written up.",
    tech: [],
    placeholder: true,
  },
];

export interface SkillGroup {
  label: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    label: "Languages",
    skills: ["TypeScript", "JavaScript", "Python", "Go", "Java", "SQL", "GraphQL", "HTML/CSS"],
  },
  {
    label: "Backend & Data",
    skills: [
      "Node.js",
      "NestJS",
      "Spring Boot",
      "Express",
      "FastAPI",
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "Kafka",
      "RabbitMQ",
      "Event-Driven Architecture",
      "Large-Scale Systems Design",
    ],
  },
  {
    label: "Infrastructure & Cloud",
    skills: ["AWS", "GCP", "Docker", "Kubernetes", "Terraform", "CI/CD", "K6", "SQS/SNS", "GitHub Actions"],
  },
  {
    label: "AI & LLM",
    skills: ["LLMs", "RAG", "pgvector", "Transformers", "Supervised Learning", "Neural Networks", "Applied AI"],
  },
];

export const marqueeItems = [
  "Distributed Systems",
  "Node.js",
  "TypeScript",
  "Kafka",
  "PostgreSQL",
  "Redis",
  "Kubernetes",
  "AWS",
  "GCP",
  "LLMs",
  "RAG",
  "Go",
  "Python",
  "GraphQL",
  "Stripe",
  "Docker",
];

export interface Award {
  year: string;
  title: string;
  org: string;
  detail: string;
}

export const awards: Award[] = [
  {
    year: "2021",
    title: "Winner — Arab & Africa Collegiate Programming Contest",
    org: "ACM ICPC · West African Region",
    detail: "First place in the regional collegiate programming championship.",
  },
  {
    year: "2021",
    title: "2nd Place — Nigerian Collegiate Programming Contest",
    org: "ACM ICPC",
    detail: "Runner-up in the national round of the ICPC.",
  },
  {
    year: "2023",
    title: "Team Lead — Code for Good Hackathon",
    org: "J.P. Morgan Chase × Kosi Africa",
    detail: "Led backend engineering of a donations management system in a 24-hour sprint.",
  },
  {
    year: "2021",
    title: "Contributor — Code for Good Hackathon",
    org: "J.P. Morgan Chase",
    detail: "Built a resource recommendation system for 2,000+ patients with mental trauma.",
  },
  {
    year: "2021",
    title: "Inside Look Participant",
    org: "Google · EMEA",
    detail: "One of 36 candidates selected from thousands across Europe, the Middle East, and Africa.",
  },
];

export const contact = {
  sub: "Open to senior backend, distributed systems, and applied AI roles — remote or on-site.",
} as const;
