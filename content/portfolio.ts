export type SelectedProject = {
  reference: string;
  employer: string;
  title: string;
  period: string;
  problem: string;
  contribution: string[];
  outcome: string;
  technologies: string[];
};

export type ExperienceEntry = {
  period: string;
  employer: string;
  title: string;
  location: string;
  focus: string;
};

export const profile = {
  name: "Muhammad Khalili Kamal",
  shortName: "Khalili Kamal",
  role: "Senior Full-Stack Engineer",
  location: "Cyberjaya, Malaysia",
  headline: "Senior Full-Stack Engineer",
  introduction:
    "I build cloud platforms, secure APIs, payment integrations, and practical automation that teams can operate with confidence.",
  email: "the.khalili.kamal@gmail.com",
  linkedin: "https://linkedin.com/in/muhammad-khalili-kamal-81ab78177",
  resumeUrl: "/muhammad-khalili-kamal-resume.pdf",
} as const;

export const atAGlance = [
  { label: "Experience", value: "7+ years", note: "Production systems" },
  { label: "Core", value: "Python · PHP · TypeScript", note: "FastAPI · Laravel · React" },
  { label: "Cloud", value: "Azure · AWS · Google Cloud", note: "CI/CD · IaC · recovery" },
  { label: "Domains", value: "Operations · Payments · GovTech", note: "Secure, integrated workflows" },
] as const;

export const selectedProjects: SelectedProject[] = [
  {
    reference: "SELECTED WORK / 01",
    employer: "CryoCord Sdn Bhd",
    title: "Internal operations and client account platforms",
    period: "2026 — present",
    problem:
      "Sensitive HR, operational, and client-account workflows needed clearer ownership, stronger access boundaries, and dependable cloud delivery.",
    contribution: [
      "Built internal workflows with Kanban, calendars, granular RBAC, audit history, and deep-linked notifications.",
      "Developed Python/FastAPI and PostgreSQL services for controlled client-data workflows, backed by automated tests.",
      "Connected practical knowledge automation to governed internal context while keeping recovery and deployment visible.",
    ],
    outcome:
      "Replaced fragmented coordination with shared operational surfaces designed for traceability, controlled access, and supportability.",
    technologies: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "React",
      "Azure",
      "Google Cloud",
      "Supabase",
    ],
  },
  {
    reference: "SELECTED WORK / 02",
    employer: "MY E.G. Services Berhad",
    title: "Payment gateway and government systems",
    period: "2020 — 2022",
    problem:
      "Public-facing services and payment flows had to remain correct across banking providers, asynchronous status changes, and production support.",
    contribution: [
      "Contributed to payment gateway services offered to businesses in Malaysia, with development responsibilities across integrations and production support.",
      "Worked on banking and payment integrations including RHB, Maybank, Atome, and Ksher WeChat Pay.",
      "Contributed to MySafeTravel and SafeQ systems supporting Ministry of Health workflows.",
    ],
    outcome:
      "Delivered and supported high-trust integrations across payment, enterprise, and government boundaries.",
    technologies: ["Laravel", "PHP", "SQL", "REST APIs", "Microservices", "Socket.IO"],
  },
  {
    reference: "SELECTED WORK / 03",
    employer: "IQI Global",
    title: "Performance, payments, and practical AI",
    period: "2025",
    problem:
      "Commerce workflows needed faster data access, less payment dependency, and lower-friction inventory entry.",
    contribution: [
      "Optimized WordPress and Corcel query paths before adding new product surface area.",
      "Built dedicated and event-payment functionality around real commercial workflows.",
      "Connected image and voice extraction to structured inventory entry and property workflows.",
    ],
    outcome:
      "Improved WordPress query efficiency by more than 50% while delivering payment and AI-assisted workflow improvements.",
    technologies: ["PHP", "Laravel", "WordPress", "Corcel", "Node.js", "AWS Lambda", "LLM tools"],
  },
];

export const experience: ExperienceEntry[] = [
  {
    period: "Feb 2026 — present",
    employer: "CryoCord Sdn Bhd",
    title: "Full Stack Developer (AI & Automation)",
    location: "Cyberjaya",
    focus: "Secure internal operations, client-data platforms, cloud delivery, and automation.",
  },
  {
    period: "Oct 2025 — Jan 2026",
    employer: "MAP2U Sdn Bhd",
    title: "Senior Application Developer Engineer",
    location: "Nilai",
    focus: "Government and geospatial platforms including IRDA Insight, DisasterNow, NPIS, and Kampung Digital.",
  },
  {
    period: "Feb 2025 — Aug 2025",
    employer: "IQI Global",
    title: "Full Stack Developer",
    location: "Kuala Lumpur",
    focus: "Commerce performance, payment systems, property workflows, and practical AI.",
  },
  {
    period: "Jul 2023 — Feb 2025",
    employer: "Hemmersbach",
    title: "Software Development Specialist",
    location: "Kuala Lumpur",
    focus: "Enterprise backend delivery, performance, testing, API documentation, and CI/CD practices.",
  },
  {
    period: "Mar 2023 — Jul 2023",
    employer: "DCAP Commercial / DCAP Holdings",
    title: "Senior Software Engineer",
    location: "Kuala Lumpur",
    focus: "Live support workflows, case assignment, and memory-efficient data processing.",
  },
  {
    period: "May 2022 — Nov 2022",
    employer: "UEM Sunrise Berhad",
    title: "Executive, PHP Developer",
    location: "Kuala Lumpur",
    focus: "Internal health and sustainability systems with AWS delivery and enterprise identity.",
  },
  {
    period: "Jun 2020 — May 2022",
    employer: "MY E.G. Services Berhad",
    title: "Software Developer",
    location: "Malaysia",
    focus: "Payment gateway services, banking integrations, and government platforms.",
  },
  {
    period: "Dec 2019 — May 2020",
    employer: "Unijaya Resources",
    title: "Web System and Mobile Apps Developer",
    location: "Kuala Lumpur",
    focus: "Government and enterprise web/mobile applications, requirements, and user training.",
  },
];

export const capabilities = [
  {
    reference: "CAPABILITY / 01",
    title: "Backend and data",
    body: "APIs, service boundaries, data modelling, access control, auditability, and integration state.",
    tools: ["Python", "FastAPI", "PHP", "Laravel", "Node.js", "PostgreSQL", "SQL"],
  },
  {
    reference: "CAPABILITY / 02",
    title: "Frontend and workflow",
    body: "Operational interfaces that make ownership, permissions, status, and next actions easy to understand.",
    tools: ["React", "TypeScript", "Vue", "Next.js", "PWA", "Design systems"],
  },
  {
    reference: "CAPABILITY / 03",
    title: "Cloud and production",
    body: "Repeatable delivery with testing, observability, infrastructure as code, backup, rollback, and recovery.",
    tools: ["Azure", "AWS", "Google Cloud", "Docker", "Bicep", "CI/CD", "Playwright"],
  },
  {
    reference: "CAPABILITY / 04",
    title: "Integration and automation",
    body: "Payments, identity, third-party APIs, data movement, MCP tools, and AI grounded in real operations.",
    tools: ["REST APIs", "Payments", "Entra ID", "MCP", "LLM tools", "Workflow automation"],
  },
] as const;

export const services = [
  {
    reference: "01",
    title: "Secure internal platforms",
    body: "Turn fragmented operations into governed, auditable workflows across backend, frontend, data, and cloud.",
  },
  {
    reference: "02",
    title: "Payments and integrations",
    body: "Design dependable contracts, state handling, reconciliation, and recovery across organizational boundaries.",
  },
  {
    reference: "03",
    title: "Cloud delivery and automation",
    body: "Move systems toward repeatable releases, production visibility, and automation that solves real operational friction.",
  },
] as const;

export const workingPrinciples = [
  "Make ownership and source-of-truth decisions explicit.",
  "Design permissions, failure paths, audit history, and recovery together.",
  "Use AI only where it removes measurable workflow friction.",
] as const;
