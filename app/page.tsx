import { AuroraArtifactScene } from "../components/AuroraArtifactScene";
import { CareerTimeline } from "../components/CareerTimeline";
import { CopyEmailButton } from "../components/CopyEmailButton";
import { MotionProvider } from "../components/MotionProvider";
import { PointerAura } from "../components/PointerAura";
import { ScrollReveal } from "../components/ScrollReveal";
import { SiteNav } from "../components/SiteNav";
import { SystemsShowcase } from "../components/SystemsShowcase";
import {
  capabilities,
  credentials,
  experience,
  heroHighlights,
  heroMetrics,
  profile,
  selectedProjects,
} from "../content/portfolio";

export default function Home() {
  return (
    <MotionProvider>
      <div className="aurora-backdrop" aria-hidden="true" />
      <ScrollReveal />
      <AuroraArtifactScene />
      <PointerAura />
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <SiteNav
        name={profile.name}
        handle={profile.handle}
        resumeUrl={profile.resumeUrl}
      />

      <main id="main-content" className="page-shell">
        <section id="top" className="hero-grid" aria-labelledby="hero-title">
          <div className="hero-main">
            <div className="status-pill">
              <span className="status-pill-dot" aria-hidden="true" />
              <span>{profile.location} · 7+ Yrs Production</span>
            </div>

            <h1 id="hero-title">{profile.headline}</h1>
            <p className="hero-role">{profile.role}</p>

            <p className="hero-bio">
              Building governed internal platforms, national payment gateways, and serverless AI workflows across{" "}
              <strong>Python/FastAPI</strong>, <strong>Laravel</strong>,{" "}
              <strong>React</strong>, and <strong>Azure/AWS</strong>.
            </p>

            <div className="hero-actions">
              <CopyEmailButton email={profile.email} />
              <a className="btn btn-ghost" href="#systems">
                <span>Explore systems</span>
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 5v14" />
                  <path d="m19 12-7 7-7-7" />
                </svg>
              </a>
              <a
                className="btn btn-ghost"
                href={profile.resumeUrl}
                download="muhammad-khalili-kamal-resume.pdf"
              >
                <span>Download resume</span>
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" x2="12" y1="15" y2="3" />
                </svg>
              </a>
            </div>

            <div className="hero-links-row">
              <a
                className="text-link"
                href={profile.github}
                target="_blank"
                rel="noreferrer"
              >
                <span>GitHub</span>
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M7 17 17 7" />
                  <path d="M7 7h10v10" />
                </svg>
              </a>
              <a
                className="text-link"
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                <span>LinkedIn</span>
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M7 17 17 7" />
                  <path d="M7 7h10v10" />
                </svg>
              </a>
            </div>
          </div>

          <div className="hero-visual-col">
            <div
              className="hero-orbit-zone"
              aria-label="Interactive 3D iridescent glass artifact. Drag to rotate 360 degrees."
            >
              <span className="orbit-hint" aria-hidden="true">
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
                  <path d="M21 3v5h-5" />
                </svg>
                <span>Drag to rotate · 360°</span>
              </span>
            </div>

            <aside
              className="glass-card now-card"
              data-accent="emerald"
              aria-label="Current work at CryoCord"
            >
              <div className="now-head">
                <span className="now-title">Now building at CryoCord</span>
                <span className="badge badge-emerald">2026 - Present</span>
              </div>

              <div className="now-items">
                {heroHighlights.map((item) => (
                  <div className="now-item" key={item.name}>
                    <div className="now-item-top">
                      <span>{item.name}</span>
                      <span
                        className={
                          item.accent === "emerald"
                            ? "now-tag-emerald"
                            : "now-tag-cyan"
                        }
                      >
                        {item.tag}
                      </span>
                    </div>
                    <p>{item.note}</p>
                  </div>
                ))}
              </div>

              <div className="now-metrics">
                {heroMetrics.map((metric) => (
                  <div key={metric.label}>
                    <div className="metric-val" data-accent={metric.accent}>
                      {metric.value}
                    </div>
                    <div className="metric-label">{metric.label}</div>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </section>

        <SystemsShowcase projects={selectedProjects} />

        <CareerTimeline experience={experience} credentials={credentials} />

        <section id="stack" aria-labelledby="stack-title">
          <div className="section-head">
            <div>
              <h2 id="stack-title">Core tools &amp; infrastructure</h2>
              <p className="section-sub">
                Technologies shipped in regulated enterprise, fintech, and cloud-native environments.
              </p>
            </div>
          </div>

          <div className="stack-grid">
            {capabilities.map((group) => (
              <article
                key={group.label}
                className="glass-card stack-card"
                data-accent={group.accent}
                data-reveal="rise"
              >
                <span className="stack-label" data-accent={group.accent}>
                  {group.label}
                </span>
                <p>{group.items.join(", ")}</p>
              </article>
            ))}
          </div>
        </section>

        <footer className="site-footer" id="contact">
          <div>
            <div className="footer-title">Let&apos;s build something dependable.</div>
            <div className="footer-meta">
              {profile.location} · {profile.email}
            </div>
          </div>

          <nav className="footer-links" aria-label="Contact links">
            <a className="footer-email" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a
              href={profile.resumeUrl}
              download="muhammad-khalili-kamal-resume.pdf"
            >
              Resume
            </a>
            <a href="#top">Back to top</a>
          </nav>
        </footer>
      </main>
    </MotionProvider>
  );
}
