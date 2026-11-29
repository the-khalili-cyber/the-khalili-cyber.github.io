export type SystemCategory = "ai" | "pay";

export type SelectedProject = {
  id: string;
  employer: string;
  title: string;
  period: string;
  badge: string;
  accent: "cyan" | "emerald";
  categories: SystemCategory[];
  summary: string;
  technologies: string[];
};

export type ExperienceEntry = {
  period: string;
  employer: string;
  title: string;
  location: string;
  current?: boolean;
  summary: string;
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
    note: "MCP AI knowledge chat, RBAC, NPRA/MOH rollback & QR/barcode PWA.",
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
    employer: "CryoCord",
    title: "CAMS — Client Account Management",
    period: "2026 — Present",
    badge: "Realtime + Fintech",
    accent: "cyan",
    categories: ["ai", "pay"],
    summary:
      "Controlled client-data platform built with Python, FastAPI, PostgreSQL, and Pytest. Features React/React DOM workflows, WebSocket real-time dashboards for Sales Consultants/Admin/Ops, AutoCount Cloud-to-on-premises receipt sync, and end-to-end Razorpay Curlec integration on Azure Container Apps.",
    technologies: ["FastAPI", "PostgreSQL", "React", "WebSockets", "Azure", "Curlec"],
  },
  {
    id: "cryocord-ics",
    employer: "CryoCord",
    title: "ICS & Parking/Visitor PWA",
    period: "2026 — Present",
    badge: "NPRA / MOH Compliant",
    accent: "emerald",
    categories: ["ai"],
    summary:
      "Internal operations system replacing legacy workflows with Kanban tracking, MCP AI knowledge chat, granular RBAC, audit logs, deep-linked notifications, and a QR/barcode parking & visitor PWA. Engineered with Supabase backups, Azure revision rollback, Entra ID SSO, Bicep IaC, and Google Cloud Run.",
    technologies: ["MCP AI", "Bicep IaC", "Cloud Run", "Supabase", "Entra ID", "PWA"],
  },
  {
    id: "iqi-payments-ai",
    employer: "IQI Global",
    title: "Payment Platform & AI Inventory",
    period: "Feb — Aug 2025",
    badge: ">50% Query Gain",
    accent: "cyan",
    categories: ["ai", "pay"],
    summary:
      "Optimized the Corcel/WordPress integration layer to improve query efficiency by more than 50%. Built a dedicated internal payment platform with Stripe event payments, shipped AI-assisted inventory extraction from image and voice input, and contributed to the IVM Dubai property valuation system.",
    technologies: ["Laravel · Filament", "Stripe", "AWS Lambda", "Bun / Node", "LLM Tools"],
  },
  {
    id: "myeg-gateway-moh",
    employer: "MY E.G. Services",
    title: "MYEG Payment Gateway & MoH Systems",
    period: "2020 — 2022",
    badge: "National Scale",
    accent: "emerald",
    categories: ["pay"],
    summary:
      "Developer in Charge for the MYEG Malaysia Payment Gateway—integrating RHB, Maybank, CardBiz, Atome, CCS, Ksher WeChat Pay, and MyDC crypto—alongside real-time Laravel and Socket.IO features for MySafeTravel and SafeQ supporting Malaysia's Ministry of Health.",
    technologies: ["Laravel APIs", "Microservices", "Banking APIs", "Socket.IO", "AWS"],
  },
];

export const experience: ExperienceEntry[] = [
  {
    period: "Feb 2026 — Present",
    employer: "CryoCord Sdn Bhd",
    title: "Full Stack Developer (AI & Automation)",
    location: "Cyberjaya, Malaysia",
    current: true,
    summary:
      "Architected ICS and CAMS; provisioned Azure Container Apps/Functions, Bicep IaC, Google Cloud Run, Supabase, and Entra ID SSO; built AutoCount Cloud-to-on-prem connectivity and Razorpay Curlec integration; practicing AI agent workflows and harnesses.",
  },
  {
    period: "Oct 2025 — Jan 2026",
    employer: "MAP2U Sdn Bhd",
    title: "Senior Application Developer Engineer",
    location: "Nilai, Malaysia",
    summary:
      "Led the Insight module for IRDA and delivered features across DisasterNow, NPIS, and Kampung Digital Melaka initiatives; built CMS capabilities and enhanced PowerPoint report exports.",
  },
  {
    period: "Feb 2025 — Aug 2025",
    employer: "IQI Global",
    title: "Full Stack Developer",
    location: "Kuala Lumpur",
    summary:
      "Improved WordPress/Corcel query efficiency by more than 50%, built a dedicated payment platform with Stripe event payments, delivered image/voice AI inventory tools, and contributed to the IVM Dubai valuation system.",
  },
  {
    period: "Jul 2023 — Feb 2025",
    employer: "Hemmersbach",
    title: "Software Development Specialist",
    location: "Kuala Lumpur",
    summary:
      "Delivered enterprise backend logic, authenticated APIs, caching, query optimization, PEST/PHPUnit testing, Swagger API documentation, Laravel security sharing, and GitLab CI/CD automation.",
  },
  {
    period: "Mar 2023 — Jul 2023",
    employer: "DCAP Commercial / DCAP Holdings",
    title: "Senior Software Engineer",
    location: "Kuala Lumpur",
    summary:
      "Delivered full-stack Laravel and Vue.js enhancements including live chat via Laravel Echo and Pusher, memory chunking optimization, productivity tracking, and automated case assignment.",
  },
  {
    period: "May 2022 — Nov 2022",
    employer: "UEM Sunrise Berhad",
    title: "Executive, PHP Developer",
    location: "Kuala Lumpur",
    summary:
      "Enhanced internal Covid-19 tracking and ESG sustainability systems while implementing AWS S3, CodeDeploy, Bitbucket Pipelines, and Microsoft Active Directory integration.",
  },
  {
    period: "Jun 2020 — May 2022",
    employer: "MY E.G. Services Berhad",
    title: "Software Developer",
    location: "Malaysia",
    summary:
      "Developer in Charge for MYEG Malaysia Payment Gateway (RHB, Maybank, CardBiz, Atome, CCS, Ksher WeChat Pay, MyDC) and contributor to MySafeTravel and SafeQ Covid-19 systems for Malaysia's Ministry of Health.",
  },
  {
    period: "Dec 2019 — May 2020",
    employer: "Unijaya Resources",
    title: "Web System and Mobile Apps Developer",
    location: "Kuala Lumpur",
    summary:
      "Built government and enterprise web/mobile systems (MedCast2.0, eKonsular, TEKUN, LDP2M2, RAMCI/Experian), secure Laravel Passport APIs, and Ionic hybrid apps; trained staff on Git and secure APIs.",
  },
  {
    period: "2016 — 2019",
    employer: "Earlier Experience & Education",
    title: "Backend Engineering Roles, PETRONAS Internship & UiTM",
    location: "Malaysia",
    summary:
      "Backend/software roles at Vision Technology Consulting, HIERO7, Finexus Group, and Accenture; Data Analyst & Visualization Intern at PETRONAS (Focused Recognition on Data Visualization); B.Sc. (Hons) Information Technology at Universiti Teknologi MARA (Dean's List Award).",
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
