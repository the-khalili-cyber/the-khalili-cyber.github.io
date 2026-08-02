export type SystemStory = {
  id: string;
  reference: string;
  title: string;
  context: string;
  constraints: string[];
  decisions: string[];
  system: string[];
  evidence: string;
  technologies: string[];
};

export const profile = {
  name: "Muhammad Khalili Kamal",
  shortName: "Khalili Kamal",
  role: "Systems-focused Full-Stack & Cloud Engineer",
  location: "Cyberjaya, Malaysia",
  headline: "I turn operational complexity into systems people can trust.",
  introduction:
    "Senior full-stack and cloud engineer building secure workflows, integrations, and AI-enabled internal platforms.",
  email: "the.khalili.kamal@gmail.com",
  linkedin:
    "https://linkedin.com/in/muhammad-khalili-kamal-81ab78177",
} as const;

export const proofPoints = [
  {
    value: "7+ years",
    label: "delivering production systems",
  },
  {
    value: "High-trust work",
    label: "payments, regulated workflows, sensitive data",
  },
  {
    value: "Multi-cloud",
    label: "Azure, Google Cloud, AWS, and serverless delivery",
  },
] as const;

export const operatingThesis = [
  {
    reference: "01",
    title: "Find the real source of risk",
    body: "The hard problem is often not the interface. It is unclear ownership, fragmented data, or a workflow that cannot explain what happened.",
  },
  {
    reference: "02",
    title: "Draw a dependable boundary",
    body: "Identity, permissions, validation, audit history, integrations, and recovery are designed as one operating system - not bolted on later.",
  },
  {
    reference: "03",
    title: "Leave a system people can run",
    body: "Testing, deployment discipline, documentation, rollback, and useful operational context make the result supportable after launch.",
  },
] as const;

export const waysToHelp = [
  {
    reference: "ENGAGEMENT / 01",
    title: "Stabilize an operational system that has become hard to trust.",
    when:
      "Critical work depends on manual handoffs, fragmented tools, unclear ownership, or production fixes that keep returning.",
    contribution: [
      "Map the real workflow, source of truth, permissions, and failure paths",
      "Separate urgent stabilization from structural modernization",
      "Build a staged delivery plan with testing, recovery, and rollback in view",
    ],
    result:
      "A decision-ready recovery path and a system that becomes easier to explain, operate, and improve.",
  },
  {
    reference: "ENGAGEMENT / 02",
    title: "Lead secure platform delivery from discovery to production.",
    when:
      "An internal platform or client-facing workflow needs senior ownership across backend, frontend, data, cloud, and release boundaries.",
    contribution: [
      "Turn operational requirements into explicit system boundaries",
      "Connect RBAC, validation, audit history, notifications, and user flow",
      "Stay hands-on through architecture, implementation, testing, and release",
    ],
    result:
      "A production system designed as one supportable operating model rather than a collection of disconnected features.",
  },
  {
    reference: "ENGAGEMENT / 03",
    title: "Make integrations and migrations safe enough to operate.",
    when:
      "Payments, identity, APIs, or data movement must cross organizational and technical boundaries without losing control of state.",
    contribution: [
      "Define contracts, ownership, validation, and reconciliation rules",
      "Design for asynchronous updates, retries, cutover, and rollback",
      "Create the operational evidence needed to troubleshoot after launch",
    ],
    result:
      "A dependable integration path with clearer state, safer change, and fewer surprises handed to the people running it.",
  },
] as const;

export const systemStories: SystemStory[] = [
  {
    id: "internal-operations",
    reference: "CASE 01 / OPERATIONS",
    title: "Internal operations, made legible",
    context:
      "Legacy HR and operational workflows needed better coordination, data accuracy, visibility, access control, and notification handling.",
    constraints: [
      "Sensitive employee and regulated operational data",
      "Multiple workflows, roles, clouds, and notification channels",
      "Recovery and support concerns beyond feature delivery",
    ],
    decisions: [
      "Treat permissions, auditability, notifications, and navigation as one workflow",
      "Make deployment revisions, backup strategy, and rollback part of the system boundary",
      "Ground knowledge chat in controlled internal context",
    ],
    system: [
      "Internal HR web platform with Kanban and calendar workflows",
      "Granular RBAC, audit logs, and deep-linked email/in-app notifications",
      "MCP-based internal knowledge chat and cloud-native delivery",
    ],
    evidence:
      "The platform replaced legacy coordination steps with a shared operational surface designed for clearer access, traceability, and recovery.",
    technologies: [
      "React",
      "Supabase",
      "Google Cloud Run",
      "Azure Functions",
      "Azure Container Apps",
      "Microsoft Entra ID",
      "Bicep",
    ],
  },
  {
    id: "client-account-management",
    reference: "CASE 02 / DATA CONTROL",
    title: "Sensitive client data, under explicit control",
    context:
      "Client account information needed structured workflows, clear access boundaries, validation, auditability, and reliable cloud delivery.",
    constraints: [
      "Sensitive records with role-dependent access",
      "Data integrity across API and interface boundaries",
      "A delivery path that remained testable and repeatable",
    ],
    decisions: [
      "Model access control and audit history in the backend contract",
      "Validate at the API boundary and exercise behavior with automated tests",
      "Design application and infrastructure changes as one release unit",
    ],
    system: [
      "Python/FastAPI services and a PostgreSQL data model",
      "REST APIs, validation, RBAC, and audit trails",
      "React account workflows deployed across Azure managed services",
    ],
    evidence:
      "Security, data control, testability, and deployment discipline were delivered as one system rather than disconnected features.",
    technologies: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Pytest",
      "React",
      "Azure Container Apps",
      "Azure Static Web Apps",
    ],
  },
  {
    id: "payments",
    reference: "CASE 03 / INTEGRATIONS",
    title: "Payment integrations that survive the handoffs",
    context:
      "Payment systems have to stay correct across third-party APIs, asynchronous status changes, customer-facing feedback, and production troubleshooting.",
    constraints: [
      "Banking and payment providers with different contracts",
      "Asynchronous state and failure paths",
      "Operational support without exposing confidential transaction flows",
    ],
    decisions: [
      "Give payment state and integration boundaries first-class treatment",
      "Keep customer feedback and operational visibility connected to backend events",
      "Own production troubleshooting as part of delivery",
    ],
    system: [
      "Laravel APIs, SQL features, and microservice integrations",
      "RHB, Maybank, CardBiz, Atome, CCS, and Ksher WeChat Pay connections",
      "Real-time experience improvements using Laravel Echo and Socket.IO",
    ],
    evidence:
      "Served as Developer in Charge for a Malaysian payment gateway and contributed multiple banking and payment integrations.",
    technologies: [
      "Laravel",
      "SQL",
      "Microservices",
      "SendGrid",
      "reCAPTCHA",
      "Laravel Echo",
      "Socket.IO",
    ],
  },
  {
    id: "commerce-ai",
    reference: "CASE 04 / PRACTICAL AI",
    title: "AI attached to a real commerce workflow",
    context:
      "Commerce work needed faster data access, less payment dependency, and a practical way to turn image and voice input into usable inventory information.",
    constraints: [
      "Existing WordPress and Corcel integration layers",
      "Real payment and inventory workflows",
      "AI output had to reduce input friction, not become a novelty feature",
    ],
    decisions: [
      "Optimize the existing data path before adding new surface area",
      "Build a dedicated payment platform where third-party dependency created friction",
      "Use image and voice extraction at the point of inventory entry",
    ],
    system: [
      "Optimized WordPress/Corcel query usage",
      "Dedicated payment platform and event-payment functionality",
      "AI-assisted inventory extraction plus property-valuation workflows",
    ],
    evidence:
      "Improved WordPress query usage efficiency by more than 50%, while delivering AI-assisted inventory and dedicated payment functionality.",
    technologies: [
      "PHP",
      "Laravel",
      "WordPress",
      "Corcel",
      "Node.js",
      "AWS Lambda",
      "LLM tools",
    ],
  },
];

export const capabilities = [
  {
    reference: "CAP / 01",
    title: "Secure operational systems",
    description:
      "Internal platforms, client portals, approvals, RBAC, audit logs, notifications, and sensitive-data workflows.",
    signals: ["Identity", "Auditability", "Workflow control"],
  },
  {
    reference: "CAP / 02",
    title: "Integration and migration",
    description:
      "Payments, banking, REST APIs, identity, source-of-truth transitions, reconciliation, cutover, and rollback.",
    signals: ["APIs", "State handling", "Data movement"],
  },
  {
    reference: "CAP / 03",
    title: "Applied AI and automation",
    description:
      "Knowledge retrieval, MCP-based tools, image/voice extraction, and workflow automation with human and access-control boundaries.",
    signals: ["MCP", "Retrieval", "Operational context"],
  },
  {
    reference: "CAP / 04",
    title: "Cloud delivery and reliability",
    description:
      "Azure, Google Cloud, AWS, Docker, PostgreSQL, infrastructure as code, CI/CD, testing, backup, and rollback.",
    signals: ["Multi-cloud", "Testing", "Recovery"],
  },
] as const;

export const principles = [
  {
    number: "I",
    title: "Make ownership explicit.",
    body: "Every important dataset needs a clear source of truth.",
  },
  {
    number: "II",
    title: "Design for failure.",
    body: "Retries, audit history, backups, rollback, and reconciliation belong in the initial design.",
  },
  {
    number: "III",
    title: "Secure the workflow, not only the endpoint.",
    body: "Permissions, validation, data exposure, and human operations must agree.",
  },
  {
    number: "IV",
    title: "Use AI where it removes real friction.",
    body: "AI earns its place when grounded in an operational workflow with useful output and safe boundaries.",
  },
] as const;

export const reliabilityEvidence = [
  "Caching and query optimization",
  "PEST/PHPUnit, Vitest, Pytest & Playwright practices",
  "Swagger API documentation",
  "Code review and security awareness",
  "CI/CD command automation and deployment checklists",
  "Memory-efficient processing through chunking",
  "Production troubleshooting across enterprise and government systems",
] as const;

export const trajectory = [
  {
    period: "2019 - 2022",
    title: "APIs, government systems, and payments",
    body: "Built secure web/mobile systems, supported enterprise integrations, and took responsibility for a Malaysian payment gateway.",
  },
  {
    period: "2022 - 2025",
    title: "Enterprise delivery and production quality",
    body: "Strengthened cloud deployment, performance, testing, documentation, and operational visibility across internal and commercial systems.",
  },
  {
    period: "2025 - NOW",
    title: "Cloud-native operations and practical AI",
    body: "Focused on secure internal platforms, controlled client data, multi-cloud delivery, workflow automation, and AI connected to real work.",
  },
] as const;
