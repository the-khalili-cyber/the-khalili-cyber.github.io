import { CopyEmailButton } from "../components/CopyEmailButton";
import { GridSnapCursor } from "../components/GridSnapCursor";
import { ScrollReveal } from "../components/ScrollReveal";
import { SentinelScene } from "../components/SentinelScene";
import { SystemsShowcase } from "../components/SystemsShowcase";
import { ThemeToggle } from "../components/ThemeToggle";
import {
  capabilities,
  experience,
  heroHighlights,
  heroMetrics,
  profile,
  selectedProjects,
} from "../content/portfolio";

export default function Home() {
  return (
    <>
      <ScrollReveal />
      <SentinelScene />
      <GridSnapCursor />
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <header className="site-header">
        <div className="nav-inner">
          <a className="brand" href="#top" aria-label={`${profile.name}, home`}>
            <span className="brand-dot" aria-hidden="true" />
            <span>khalili.</span>
            <span className="brand-handle">{profile.handle}</span>
          </a>

          <nav className="site-nav" aria-label="Primary navigation">
            <a className="nav-link" href="#systems">
              Systems
            </a>
            <a className="nav-link" href="#career">
              Career
            </a>
            <a className="nav-link" href="#stack">
              Stack
            </a>
            <ThemeToggle />
            <a
              className="nav-resume"
              href={profile.resumeUrl}
              download="muhammad-khalili-kamal-resume.pdf"
            >
              Resume ↓
            </a>
          </nav>
        </div>
      </header>

      <main id="main-content" className="page-shell">
        <section id="top" className="hero-grid" aria-labelledby="hero-title">
          <div className="hero-main">
            <div>
              <div className="status-pill">
                <span className="status-pill-dot" aria-hidden="true" />
                <span>{profile.location} · 7+ Yrs Production</span>
              </div>
              <h1 id="hero-title">{profile.headline}</h1>
              <p className="hero-bio">
                Full Stack, Cloud &amp; AI Automation Engineer with 7+ years building governed internal platforms, national payment gateways, and serverless workflows across{" "}
                <strong>Python/FastAPI</strong>, <strong>Laravel</strong>,{" "}
                <strong>React</strong>, and <strong>Azure/AWS</strong>.
              </p>
            </div>

            <div className="hero-actions">
              <CopyEmailButton email={profile.email} />
              <a className="btn btn-ghost" href="#systems">
                Explore systems ↓
              </a>
              <a
                className="btn btn-ghost"
                href={profile.resumeUrl}
                download="muhammad-khalili-kamal-resume.pdf"
              >
                Download resume ↓
              </a>
              <a
                className="btn btn-ghost"
                href={profile.github}
                target="_blank"
                rel="noreferrer"
              >
                GitHub ↗
              </a>
              <a
                className="btn btn-ghost"
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>

          <aside className="lum-card now-card" data-accent="emerald" aria-label="Current work at CryoCord">
            <div className="now-head">
              <span className="now-kicker">NOW BUILDING @ CRYOCORD</span>
              <span className="badge badge-emerald">2026 — Present</span>
            </div>

            <div className="now-items">
              {heroHighlights.map((item) => (
                <div className="now-item" key={item.name}>
                  <div className="now-item-top">
                    <span>{item.name}</span>
                    <span
                      className={
                        item.accent === "emerald" ? "now-tag-emerald" : "now-tag-cyan"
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
        </section>

        <SystemsShowcase projects={selectedProjects} />

        <section id="career" aria-labelledby="career-title">
          <div className="section-head">
            <div>
              <span className="section-kicker">02 / Career Record</span>
              <h2 id="career-title">7+ years across enterprise, govtech &amp; AI</h2>
            </div>
          </div>

          <div className="lum-card career-card" data-accent="cyan">
            {experience.map((entry, index) => (
              <details
                key={`${entry.employer}-${entry.period}`}
                className="career-row"
                open={index === 0}
                data-reveal="rise"
              >
                <summary className="career-summary">
                  <span className="career-title-wrap">
                    <span
                      className={entry.current ? "career-dot is-current" : "career-dot"}
                      aria-hidden="true"
                    />
                    <span>
                      <span className="career-role">{entry.title}</span>{" "}
                      <span className="career-employer">· {entry.employer}</span>
                    </span>
                  </span>
                  <span className="career-period">
                    {entry.period} · {entry.location}
                  </span>
                </summary>
                <p className="career-body">{entry.summary}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="stack" aria-labelledby="stack-title">
          <div className="section-head">
            <div>
              <span className="section-kicker">03 / Technical Stack</span>
              <h2 id="stack-title">Core tools &amp; infrastructure</h2>
            </div>
          </div>

          <div className="stack-grid">
            {capabilities.map((group) => (
              <article
                key={group.label}
                className="lum-card stack-card"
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
              Resume ↓
            </a>
            <a href="#top">Top ↑</a>
          </nav>
        </footer>
      </main>
    </>
  );
}
