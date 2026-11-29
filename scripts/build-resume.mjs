import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const publicCopy = path.join(root, "public", "muhammad-khalili-kamal-resume.pdf");
const archiveCopy = path.join(root, "output", "pdf", "muhammad-khalili-kamal-resume.pdf");

const resumeHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <style>
    @page { size: A4; margin: 14mm 14mm 14mm 14mm; }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: -apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", Arial, sans-serif;
      color: #0f172a;
      font-size: 9.2pt;
      line-height: 1.42;
    }
    header {
      border-bottom: 1.5px solid #0f172a;
      padding-bottom: 8px;
      margin-bottom: 10px;
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      gap: 16px;
    }
    h1 {
      margin: 0;
      font-size: 19pt;
      font-weight: 700;
      letter-spacing: -0.02em;
    }
    .subtitle {
      margin-top: 2px;
      font-size: 9.5pt;
      color: #0369a1;
      font-weight: 600;
    }
    .meta {
      text-align: right;
      font-size: 8.3pt;
      color: #475569;
      line-height: 1.45;
    }
    h2 {
      margin: 11px 0 5px;
      font-size: 8.5pt;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: #0369a1;
      border-bottom: 1px solid #cbd5e1;
      padding-bottom: 2px;
    }
    p { margin: 0 0 6px; }
    .skills-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 3px;
      font-size: 8.5pt;
    }
    .skills-grid strong { color: #0f172a; }
    .role {
      margin-bottom: 8px;
      break-inside: avoid;
    }
    .role-head {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 12px;
      font-weight: 700;
      font-size: 9.4pt;
    }
    .role-period {
      font-size: 8.2pt;
      font-weight: 600;
      color: #475569;
      white-space: nowrap;
    }
    ul {
      margin: 3px 0 0;
      padding-left: 15px;
    }
    li {
      margin-bottom: 2px;
      font-size: 8.5pt;
    }
  </style>
</head>
<body>
  <header>
    <div>
      <h1>Muhammad Khalili Kamal</h1>
      <div class="subtitle">Full Stack Developer | Cloud &amp; Serverless Engineer | AI &amp; Automation</div>
    </div>
    <div class="meta">
      Kuala Lumpur, Malaysia<br />
      khaliliasyraf@gmail.com<br />
      github.com/the-khalili-cyber<br />
      linkedin.com/in/muhammad-khalili-kamal-81ab78177
    </div>
  </header>

  <h2>Professional Summary</h2>
  <p>
    Full Stack Developer with 7+ years of experience building enterprise web platforms, secure APIs, cloud-native services, and automation systems. Experienced in Python, FastAPI, React, Azure, PostgreSQL, testing, CI/CD, and data-driven workflows. Currently developing a Client Account Management System (CAMS) for controlled management of sensitive client data using an internal product platform, and developing hands-on experience with AI agents and agent harnesses at CryoCord.
  </p>

  <h2>Core Technical Skills</h2>
  <div class="skills-grid">
    <div><strong>Languages &amp; Frameworks:</strong> Python, FastAPI, Pytest, PHP, Laravel, Yii2, JavaScript, TypeScript, React, React DOM, Next.js, Node.js, HonoJS, Vue.js, Tailwind CSS, Ionic</div>
    <div><strong>Cloud &amp; Serverless:</strong> Azure Container Apps, Azure Static Web Apps, Azure Functions, Azure Bicep, Azure Database for PostgreSQL, Microsoft Entra ID, AWS Lambda, S3, CodeDeploy, Google Cloud Run, Supabase</div>
    <div><strong>DevOps &amp; Quality:</strong> Docker, GitLab, Bitbucket Pipelines, CI/CD automation, deployment checklists, Pytest, PEST/PHPUnit, TDD, Swagger API documentation, Jira, Confluence</div>
    <div><strong>Backend &amp; Data:</strong> REST APIs, microservices, PostgreSQL, MySQL, SQL, MSSQL, caching, query optimization, audit logging, role-based access control, secure client-data workflows</div>
    <div><strong>AI &amp; Automation:</strong> LLM features, MCP AI knowledge chat, AI inventory extraction from images/voice, workflow automation, notification pipelines, AI agents and agent harnesses</div>
    <div><strong>Integrations:</strong> Stripe, Razorpay Curlec, payment gateways, banking integrations, SendGrid, Google reCAPTCHA, Socket.IO, Laravel Echo, Pusher, Active Directory/SSO, WebSockets</div>
  </div>

  <h2>Professional Experience</h2>

  <div class="role">
    <div class="role-head">
      <span>Full Stack Developer (AI &amp; Automation) · CRYOCORD SDN BHD</span>
      <span class="role-period">Feb 2026 — Present · Cyberjaya, Malaysia</span>
    </div>
    <ul>
      <li>Architected and delivered the Internal CryoCord System (ICS), automating legacy workflows with Kanban project tracking, MCP AI knowledge chat, calendar management, granular RBAC, audit logs, and deep-linked email/in-app notifications.</li>
      <li>Engineered compliant cloud workflows for NPRA/MOH-sensitive operations, including Supabase backup strategy, Azure revision rollback, Google Cloud Run, Azure Functions/Container Apps, Microsoft Entra ID/SSO, and Bicep IaC.</li>
      <li>Developed parking and visitor management PWA capabilities including QR scanning, quick registration, activity logs, flagged-visitor alerts, barcode generation, and real-time inventory traceability.</li>
      <li>In parallel, developed CAMS (Client Account Management System) using Python, FastAPI, PostgreSQL, Pytest, and React/React DOM deployed on Azure Container Apps, Static Web Apps, and Azure Database for PostgreSQL.</li>
      <li>Implemented WebSocket-based real-time dashboards for Sales Consultants, Sales Admin, and Sales Operations; established connectivity from CAMS to AutoCount Cloud and AutoCount on-premises; led end-to-end Razorpay Curlec payment gateway integration and AI agent harness workflows.</li>
    </ul>
  </div>

  <div class="role">
    <div class="role-head">
      <span>Senior Application Developer Engineer · MAP2U Sdn Bhd</span>
      <span class="role-period">Oct 2025 — Jan 2026 · Nilai, Malaysia</span>
    </div>
    <ul>
      <li>Led development of the Insight module for the IRDA project and contributed feature delivery across DisasterNow, NPIS, and Kampung Digital Melaka initiatives; built CMS functionality and enhanced PowerPoint report exports.</li>
    </ul>
  </div>

  <div class="role">
    <div class="role-head">
      <span>Full Stack Developer · IQI Global</span>
      <span class="role-period">Feb 2025 — Aug 2025 · Kuala Lumpur, Malaysia</span>
    </div>
    <ul>
      <li>Customized and optimized the Corcel WordPress integration layer, improving WordPress query usage efficiency by more than 50%.</li>
      <li>Built a dedicated payment platform with Stripe event payments, AI-assisted inventory functionality using image and voice input, custom WordPress forms, and contributed to the IVM Dubai property valuation system (PHP Laravel, Filament, Bun, Node.js, AWS Lambda).</li>
    </ul>
  </div>

  <div class="role">
    <div class="role-head">
      <span>Software Development Specialist · Hemmersbach</span>
      <span class="role-period">Jul 2023 — Feb 2025 · Kuala Lumpur, Malaysia</span>
    </div>
    <ul>
      <li>Implemented backend business logic, authenticated APIs, caching, query optimization, PEST/PHPUnit TDD, Swagger API docs, Laravel security sharing, code reviews, and GitLab CI/CD automation.</li>
    </ul>
  </div>

  <div class="role">
    <div class="role-head">
      <span>Senior Software Engineer · DCAP Commercial / DCAP Holdings</span>
      <span class="role-period">Mar 2023 — Jul 2023 · Kuala Lumpur, Malaysia</span>
    </div>
    <ul>
      <li>Delivered full-stack Laravel and Vue.js enhancements including live chat (Laravel Echo, Pusher), chunked memory optimization, productivity tracking, and automated case assignment.</li>
    </ul>
  </div>

  <div class="role">
    <div class="role-head">
      <span>Executive, PHP Developer · UEM Sunrise Berhad</span>
      <span class="role-period">May 2022 — Nov 2022 · Kuala Lumpur, Malaysia</span>
    </div>
    <ul>
      <li>Enhanced internal Covid-19 tracking and ESG sustainability systems; implemented AWS S3, CodeDeploy, Bitbucket Pipeline CI/CD flows, and Microsoft Active Directory integration.</li>
    </ul>
  </div>

  <div class="role">
    <div class="role-head">
      <span>Software Developer · MY E.G. Services Berhad</span>
      <span class="role-period">Jun 2020 — May 2022 · Malaysia</span>
    </div>
    <ul>
      <li>Served as Developer in Charge for the MYEG Malaysia Payment Gateway (RHB, Maybank, CardBiz, Atome, CCS, Ksher WeChat Pay, MyDC crypto) and contributed to MySafeTravel and SafeQ Covid-19 quarantine systems for Malaysia's Ministry of Health using Laravel APIs, microservices, Laravel Echo, Socket.IO, and AWS.</li>
    </ul>
  </div>

  <div class="role">
    <div class="role-head">
      <span>Web System and Mobile Apps Developer · Unijaya Resources</span>
      <span class="role-period">Dec 2019 — May 2020 · Kuala Lumpur, Malaysia</span>
    </div>
    <ul>
      <li>Developed government and enterprise web/mobile systems (MedCast2.0, eKonsular, TEKUN, LDP2M2, RAMCI/Experian), secure Laravel Passport APIs, Ionic hybrid apps, Linux server administration, and staff training.</li>
    </ul>
  </div>

  <h2>Earlier Experience, Education &amp; Recognition</h2>
  <ul>
    <li><strong>Earlier Roles:</strong> Vision Technology Consulting, HIERO7, Finexus Group, and Accenture (APIs, DNS, transaction systems, Java J2EE/GlassFish, payment integrations); Data Analyst &amp; Visualization Internship at PETRONAS (Focused Recognition on Data Visualization).</li>
    <li><strong>Education:</strong> Universiti Teknologi MARA (UiTM) — Bachelor Hons. of Information Technology of Business Computing, Computer and Mathematical Science (2016 — 2019).</li>
    <li><strong>Recognition:</strong> Dean List Award; PHP Workshop Facilitator; IEEE Final Year Project participation; Big Data Analytics and Prediction Modeling Final Year Project; AWSome Day Online Conference.</li>
  </ul>
</body>
</html>`;

async function build() {
  await mkdir(path.dirname(archiveCopy), { recursive: true });
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    await page.setContent(resumeHtml, { waitUntil: "networkidle" });
    await page.pdf({
      path: publicCopy,
      format: "A4",
      printBackground: true,
    });
    await page.pdf({
      path: archiveCopy,
      format: "A4",
      printBackground: true,
    });
  } finally {
    await browser.close();
  }
  console.log("Generated:", publicCopy);
}

build();
