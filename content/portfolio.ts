export type SystemCategory = "ai" | "pay";

export type SelectedProject = {
  id: string;
  index: string;
  employer: string;
  title: string;
  period: string;
  badge: string;
  accent: "cyan" | "emerald" | "amber";
  categories: SystemCategory[];
  role: string;
  metric: {
    value: string;
    label: string;
  };
  impact: string;
  summary: string;
  coreStack: string[];
  architecture: string[];
  decisions: string[];
  technologies: string[];
};

export type ExperienceEra =
  | "AI & Regulated Platforms"
  | "Enterprise & Product Scale"
  | "GovTech & Foundations";

export type ExperienceEntry = {
  period: string;
  year: string;
  era: ExperienceEra;
  employer: string;
  title: string;
  location: string;
  current?: boolean;
  summary: string;
  linkedProjects?: { id: string; label: string }[];
};

export type CredentialItem = {
  label: string;
  organization: string;
  period: string;
  detail: string;
  accent: "cyan" | "emerald" | "amber";
};

export type CapabilityGroup = {
  label: string;
  accent: "cyan" | "emerald";
  items: string[];
};

export const profile = {
  name: "Muhammad Khalili Kamal",
  shortName: "Khalili Kamal",
  handle: "the-khalili-cyber",
  role: "Full Stack, Cloud & AI Automation Engineer",
  headline: "Muhammad Khalili Kamal",
  location: "Kuala Lumpur / Cyberjaya, Malaysia",
  introduction:
    "Full Stack, Cloud & AI Automation Engineer with 7+ years building governed internal platforms, national payment gateways, and serverless workflows across Python/FastAPI, Laravel, React, and Azure/AWS.",
  email: "khaliliasyraf@gmail.com",
  github: "https://github.com/the-khalili-cyber",
  linkedin: "https://linkedin.com/in/muhammad-khalili-kamal-81ab78177",
  resumeUrl: "/muhammad-khalili-kamal-resume.pdf",
} as const;

export const heroHighlights = [
  {
    name: "CAMS Platform",
    tag: "FastAPI · WS",
    accent: "cyan" as const,
    note: "Client account engine, AutoCount Cloud-to-on-prem bridge & Razorpay Curlec.",
  },
  {
    name: "ICS + Visitor PWA",
    tag: "MCP · Bicep",
    accent: "emerald" as const,
    note: "Model Context Protocol AI chat, RBAC, NPRA/MOH rollback & QR/barcode PWA.",
  },
];

export const heroMetrics = [
  { value: "7+ yrs", label: "Shipped", accent: "neutral" as const },
  { value: ">50%", label: "DB gain", accent: "cyan" as const },
  { value: "8+", label: "Gateways", accent: "emerald" as const },
] as const;

export const selectedProjects: SelectedProject[] = [
  {
    id: "cryocord-cams",
    index: "01",
    employer: "CryoCord",
    title: "CAMS — Client Account Management",
    period: "2026 - Present",
    badge: "Realtime + Fintech",
    accent: "cyan",
    categories: ["ai", "pay"],
    role: "Lead Full-Stack Architect",
    metric: {
      value: "Real-time",
      label: "Multi-team WS sync",
    },
    impact:
      "Unified Sales, Admin, and Ops telemetry with live WebSocket broadcasts and automated Razorpay Curlec receipt reconciliation.",
    summary:
      "Controlled client-data platform built with Python, FastAPI, PostgreSQL, and Pytest. Features React/React DOM workflows, WebSocket real-time dashboards for Sales Consultants/Admin/Ops, AutoCount Cloud-to-on-premises receipt sync, and end-to-end Razorpay Curlec integration on Azure Container Apps.",
    coreStack: ["FastAPI", "WebSockets", "Azure"],
    architecture: [
      "FastAPI modular service layer with PostgreSQL row-level governance and Pytest contract suites.",
      "Bidirectional WebSocket state broadcast keeping Sales Consultants, Admin, and Ops dashboards synchronized.",
      "Secure AutoCount Cloud-to-on-premises sync bridge reconciling receipts alongside live Razorpay Curlec webhooks.",
      "Containerized deployment on Azure Container Apps with zero-downtime revision rollouts.",
    ],
    decisions: [
      "Separated accounting sync into an idempotent queue worker so transient on-premises outages never block client checkout.",
      "Verified Razorpay Curlec webhook signatures before mutating ledger records, backed by automated Pytest replay tests.",
    ],
    technologies: ["FastAPI", "PostgreSQL", "React", "WebSockets", "Azure", "Curlec"],
  },
  {
    id: "cryocord-ics",
    index: "02",
    employer: "CryoCord",
    title: "ICS & Parking/Visitor PWA",
    period: "2026 - Present",
    badge: "NPRA / MOH Compliant",
    accent: "emerald",
    categories: ["ai"],
    role: "Platform & AI Automation Engineer",
    metric: {
      value: "Auditable",
      label: "Healthcare-grade RBAC",
    },
    impact:
      "Replaced fragmented legacy workflows with an SSO-governed operations suite and a role-scoped AI knowledge assistant compliant with Malaysia's NPRA and MOH regulators.",
    summary:
      "Internal operations system replacing legacy workflows with Kanban tracking, MCP AI knowledge chat, granular RBAC, audit logs, deep-linked notifications, and a QR/barcode parking & visitor PWA. Engineered with Supabase backups, Azure revision rollback, Entra ID SSO, Bicep IaC, and Google Cloud Run.",
    coreStack: ["MCP AI", "Bicep IaC", "Cloud Run"],
    architecture: [
      "MCP (Model Context Protocol) AI chat enabling grounded policy and SOP retrieval scoped by user permissions.",
      "Declarative Azure Bicep infrastructure paired with Entra ID SSO, immutable audit logs, and NPRA/MOH-ready rollback revisions.",
      "Offline-resilient QR/barcode parking and visitor Progressive Web App with deep-linked operational alerts.",
      "Automated Supabase snapshot backups running alongside stateless services on Google Cloud Run.",
    ],
    decisions: [
      "Enforced role checks before vector/context retrieval so staff only query documents authorized for their department.",
      "Standardized immutable Azure container revisions so compliance audits can roll back cleanly in under a minute.",
    ],
    technologies: ["MCP AI", "Bicep IaC", "Cloud Run", "Supabase", "Entra ID", "PWA"],
  },
  {
    id: "iqi-payments-ai",
    index: "03",
    employer: "IQI Global",
    title: "Payment Platform & AI Inventory",
    period: "Feb - Aug 2025",
    badge: ">50% Query Gain",
    accent: "amber",
    categories: ["ai", "pay"],
    role: "Full-Stack Developer",
    metric: {
      value: ">50%",
      label: "Query efficiency gain",
    },
    impact:
      "Improved WordPress/Corcel ORM query efficiency by more than 50% while launching Stripe event payments and multimodal inventory AI.",
    summary:
      "Optimized the Corcel/WordPress integration layer to improve query efficiency by more than 50%. Built a dedicated internal payment platform with Stripe event payments, shipped AI-assisted inventory extraction from image and voice input, and contributed to the IVM Dubai property valuation system.",
    coreStack: ["Laravel", "Stripe", "AWS Lambda"],
    architecture: [
      "Re-indexed and restructured the Corcel/WordPress query layer, eliminating N+1 paths for >50% efficiency gain.",
      "Isolated internal payment platform built on Laravel Filament and Stripe webhooks for event settlement.",
      "Serverless AWS Lambda pipeline powered by LLM tools extracting structured inventory records from photos and voice.",
      "Cross-team feature delivery for the IVM Dubai automated property valuation platform.",
    ],
    decisions: [
      "Decoupled event payment workflows into a dedicated service boundary to keep financial reconciliation cleanly isolated from marketing CMS loads.",
      "Ran multimodal image/voice parsing asynchronously via Lambda workers so user uploads return instant confirmation.",
    ],
    technologies: ["Laravel · Filament", "Stripe", "AWS Lambda", "Bun / Node", "LLM Tools"],
  },
  {
    id: "myeg-gateway-moh",
    index: "04",
    employer: "MY E.G. Services",
    title: "MYEG Payment Gateway & MoH Systems",
    period: "2020 - 2022",
    badge: "National Scale",
    accent: "emerald",
    categories: ["pay"],
    role: "Developer in Charge, Payment Gateway",
    metric: {
      value: "8+",
      label: "Banking & wallet rails",
    },
    impact:
      "Orchestrated 8+ banking and digital wallet channels plus real-time Ministry of Health border-travel clearance workflows.",
    summary:
      "Developer in Charge for the MYEG Malaysia Payment Gateway, integrating RHB, Maybank, CardBiz, Atome, CCS, Ksher WeChat Pay, and MyDC crypto, alongside real-time Laravel and Socket.IO features for MySafeTravel and SafeQ supporting Malaysia's Ministry of Health.",
    coreStack: ["Laravel APIs", "Banking APIs", "Socket.IO"],
    architecture: [
      "Unified multi-acquirer payment adapter layer supporting RHB, Maybank, CardBiz, Atome, CCS, Ksher WeChat Pay, and MyDC.",
      "Idempotent callback verification, retry queues, and settlement logging across high-volume national transactions.",
      "Real-time traveler clearance updates for MySafeTravel and SafeQ via Laravel APIs and Socket.IO.",
      "AWS-hosted microservice topology hardened for peak government portal traffic.",
    ],
    decisions: [
      "Standardized each bank and wallet behind a single adapter contract so onboarding new acquirers never required changing checkout callers.",
      "Added signature validation and reconciliation retries to protect against dropped asynchronous bank callbacks during peak load.",
    ],
    technologies: ["Laravel APIs", "Microservices", "Banking APIs", "Socket.IO", "AWS"],
  },
];

export const experience: ExperienceEntry[] = [
  {
    period: "Feb 2026 - Present",
    year: "2026",
    era: "AI & Regulated Platforms",
    employer: "CryoCord Sdn Bhd",
    title: "Full Stack Developer (AI & Automation)",
    location: "Cyberjaya, Malaysia",
    current: true,
    summary:
      "Architected ICS and CAMS; provisioned Azure Container Apps/Functions, Bicep IaC, Google Cloud Run, Supabase, and Entra ID SSO; built AutoCount Cloud-to-on-prem connectivity and Razorpay Curlec integration; practicing AI agent workflows and harnesses.",
    linkedProjects: [
      { id: "cryocord-cams", label: "Inspect CAMS" },
      { id: "cryocord-ics", label: "Inspect ICS" },
    ],
  },
  {
    period: "Oct 2025 - Jan 2026",
    year: "2025",
    era: "AI & Regulated Platforms",
    employer: "MAP2U Sdn Bhd",
    title: "Senior Application Developer Engineer",
    location: "Nilai, Malaysia",
    summary:
      "Led the Insight analytics module for IRDA (regional development authority) and delivered features across DisasterNow, NPIS (national spatial portal), and Kampung Digital Melaka initiatives; built CMS capabilities and enhanced PowerPoint report exports.",
  },
  {
    period: "Feb 2025 - Aug 2025",
    year: "2025",
    era: "AI & Regulated Platforms",
    employer: "IQI Global",
    title: "Full Stack Developer",
    location: "Kuala Lumpur, Malaysia",
    summary:
      "Improved WordPress/Corcel query efficiency by more than 50%, built a dedicated payment platform with Stripe event payments, delivered image/voice AI inventory tools, and contributed to the IVM Dubai valuation system.",
    linkedProjects: [{ id: "iqi-payments-ai", label: "Inspect Payments & AI" }],
  },
  {
    period: "Jul 2023 - Feb 2025",
    year: "2023",
    era: "Enterprise & Product Scale",
    employer: "Hemmersbach",
    title: "Software Development Specialist",
    location: "Kuala Lumpur, Malaysia",
    summary:
      "Delivered enterprise backend logic, authenticated APIs, caching, query optimization, PEST/PHPUnit testing, Swagger API documentation, Laravel security sharing, and GitLab CI/CD automation.",
  },
  {
    period: "Mar 2023 - Jul 2023",
    year: "2023",
    era: "Enterprise & Product Scale",
    employer: "DCAP Commercial / DCAP Holdings",
    title: "Senior Software Engineer",
    location: "Kuala Lumpur, Malaysia",
    summary:
      "Delivered full-stack Laravel and Vue.js enhancements including live chat via Laravel Echo and Pusher, memory chunking optimization, productivity tracking, and automated case assignment.",
  },
  {
    period: "May 2022 - Nov 2022",
    year: "2022",
    era: "Enterprise & Product Scale",
    employer: "UEM Sunrise Berhad",
    title: "Executive, PHP Developer",
    location: "Kuala Lumpur, Malaysia",
    summary:
      "Enhanced internal Covid-19 tracking and ESG sustainability systems while implementing AWS S3, CodeDeploy, Bitbucket Pipelines, and Microsoft Active Directory integration.",
  },
  {
    period: "Jun 2020 - May 2022",
    year: "2020",
    era: "GovTech & Foundations",
    employer: "MY E.G. Services Berhad",
    title: "Developer in Charge, Payment Gateway",
    location: "Selangor, Malaysia",
    summary:
      "Led MYEG Malaysia Payment Gateway integrations (RHB, Maybank, CardBiz, Atome, CCS, Ksher WeChat Pay, MyDC) and contributed real-time features to MySafeTravel and SafeQ Covid-19 systems for Malaysia's Ministry of Health.",
    linkedProjects: [{ id: "myeg-gateway-moh", label: "Inspect MYEG Gateway" }],
  },
  {
    period: "Dec 2019 - May 2020",
    year: "2019",
    era: "GovTech & Foundations",
    employer: "Unijaya Resources",
    title: "Web System and Mobile Apps Developer",
    location: "Kuala Lumpur, Malaysia",
    summary:
      "Built government and enterprise web/mobile systems (MedCast2.0, eKonsular, TEKUN, LDP2M2, RAMCI/Experian), secure Laravel Passport APIs, and Ionic hybrid apps; trained staff on Git and secure APIs.",
  },
  {
    period: "2016 - 2019",
    year: "2016",
    era: "GovTech & Foundations",
    employer: "Vision Technology · HIERO7 · Finexus · Accenture",
    title: "Backend & Software Engineering Roles",
    location: "Kuala Lumpur, Malaysia",
    summary:
      "Early-career backend, API, and enterprise software delivery across four technology consultancies and fintech teams, establishing strong foundations in relational data, production debugging, and agile delivery.",
  },
];

export const credentials: CredentialItem[] = [
  {
    label: "Academic Distinction",
    organization: "Universiti Teknologi MARA (UiTM)",
    period: "B.Sc. (Hons) IT",
    detail: "Dean's List Award recipient in Information Technology.",
    accent: "cyan",
  },
  {
    label: "Focused Recognition",
    organization: "PETRONAS",
    period: "Internship",
    detail: "Data Analyst & Visualization Intern recognized for Data Visualization impact.",
    accent: "emerald",
  },
];

export const capabilities: CapabilityGroup[] = [
  {
    label: "Backend & Data",
    accent: "cyan",
    items: [
      "Python",
      "FastAPI",
      "Pytest",
      "PHP",
      "Laravel",
      "Yii2",
      "Node.js",
      "HonoJS",
      "PostgreSQL",
      "MySQL",
      "MSSQL",
    ],
  },
  {
    label: "Frontend & Realtime",
    accent: "cyan",
    items: [
      "TypeScript",
      "React",
      "Next.js",
      "Vue.js",
      "Tailwind CSS",
      "Ionic",
      "WebSockets",
      "Laravel Echo",
      "Pusher",
    ],
  },
  {
    label: "Cloud & DevOps",
    accent: "emerald",
    items: [
      "Azure Container Apps",
      "Azure Functions",
      "Azure Bicep",
      "Entra ID / SSO",
      "AWS Lambda & S3",
      "Google Cloud Run",
      "Supabase",
      "Docker",
      "CI/CD",
    ],
  },
  {
    label: "AI & Integrations",
    accent: "emerald",
    items: [
      "MCP Knowledge Chat",
      "AI Agent Harnesses",
      "Image/Voice Extraction",
      "Stripe",
      "Razorpay Curlec",
      "Banking Gateways",
      "AutoCount Sync",
      "RBAC & Audit Trails",
    ],
  },
];
