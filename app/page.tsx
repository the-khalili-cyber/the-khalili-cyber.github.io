import type { CSSProperties } from "react";
import { AtAGlance } from "../components/AtAGlance";
import { ScrollReveal } from "../components/ScrollReveal";
import {
  capabilities,
  experience,
  profile,
  selectedProjects,
  services,
  workingPrinciples,
} from "../content/portfolio";

const revealDelay = (milliseconds: number) =>
  ({ "--reveal-delay": `${milliseconds}ms` }) as CSSProperties;

function SectionHeading({
  label,
  title,
  description,
}: {
  label: string;
  title: string;
  description?: string;
}) {
  return (
    <header className="section-heading" data-reveal="rise">
      <span className="section-label">{label}</span>
      <h2>{title}</h2>
      {description ? <p>{description}</p> : null}
    </header>
  );
}

export default function Home() {
  return (
    <>
      <ScrollReveal />
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Muhammad Khalili Kamal, home">
          <span>KK</span>
          <span>
            KHALILI KAMAL
            <small>SENIOR FULL-STACK ENGINEER / CYBERJAYA</small>
          </span>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href="#capabilities">Capabilities</a>
          <a href="#services">How I help</a>
          <a
            className="nav-resume"
            href={profile.resumeUrl}
            download="muhammad-khalili-kamal-resume.pdf"
          >
            Resume
          </a>
          <a className="nav-cta" href="#contact">
            Contact
          </a>
        </nav>
      </header>

      <main id="main-content">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="hero-copy">
            <div className="hero-kicker">
              <span>{profile.name}</span>
              <span>{profile.location}</span>
            </div>
            <h1 id="hero-title">{profile.headline}</h1>
            <p className="hero-intro">{profile.introduction}</p>
            <ul className="hero-proofline" aria-label="Professional highlights">
              <li>7+ years</li>
              <li>Python · PHP · TypeScript</li>
              <li>Azure · AWS · Google Cloud</li>
              <li>Payments · GovTech · Operations</li>
            </ul>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">
                View selected work <span aria-hidden="true">↓</span>
              </a>
              <a
                className="button button-secondary"
                href={profile.resumeUrl}
                download="muhammad-khalili-kamal-resume.pdf"
              >
                Download resume <span aria-hidden="true">↓</span>
              </a>
              <a className="button button-secondary" href={`mailto:${profile.email}`}>
                Contact me <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
          <AtAGlance />
        </section>

        <section className="work-section section-shell" id="work">
          <SectionHeading
            label="SELECTED WORK / 01"
            title="Work that connects systems to outcomes."
            description="Three examples across internal operations, payment infrastructure, performance, and practical automation. Sensitive implementation details remain generalized."
          />
          <div className="project-list">
            {selectedProjects.map((project, index) => (
              <article
                className="project"
                key={project.employer}
                data-reveal="rise"
                style={revealDelay(index * 70)}
              >
                <header className="project-head">
                  <span className="reference">{project.reference}</span>
                  <div>
                    <p>{project.employer} · {project.period}</p>
                    <h3>{project.title}</h3>
                  </div>
                </header>
                <div className="project-body">
                  <div className="project-problem">
                    <span className="detail-label">THE PROBLEM</span>
                    <p>{project.problem}</p>
                  </div>
                  <div className="project-contribution">
                    <span className="detail-label">MY CONTRIBUTION</span>
                    <ul>
                      {project.contribution.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  </div>
                  <div className="project-result">
                    <span className="detail-label">VERIFIED OUTCOME</span>
                    <p>{project.outcome}</p>
                  </div>
                  <ul className="tag-list" aria-label={`${project.employer} technologies`}>
                    {project.technologies.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="experience-section section-shell" id="experience">
          <SectionHeading
            label="CAREER RECORD / 02"
            title="A named path through production engineering."
            description="A compact view of my progression. Earlier roles and full details are available in the resume."
          />
          <ol className="experience-list">
            {experience.map((item, index) => (
              <li data-reveal="from-right" style={revealDelay(Math.min(index * 45, 220))} key={`${item.employer}-${item.period}`}>
                <span className="experience-index">{String(index + 1).padStart(2, "0")}</span>
                <span className="experience-period">{item.period}</span>
                <div className="experience-role">
                  <h3>{item.title}</h3>
                  <p>{item.employer} · {item.location}</p>
                </div>
                <p className="experience-focus">{item.focus}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="capabilities-section section-shell" id="capabilities">
          <SectionHeading
            label="TECHNICAL CAPABILITIES / 03"
            title="Senior depth across the delivery boundary."
            description="I stay hands-on from system contracts and data through the interface, cloud release, and production support."
          />
          <div className="capability-grid">
            {capabilities.map((capability, index) => (
              <article key={capability.reference} data-reveal="rise" style={revealDelay((index % 2) * 70)}>
                <span className="reference">{capability.reference}</span>
                <h3>{capability.title}</h3>
                <p>{capability.body}</p>
                <ul className="tag-list">
                  {capability.tools.map((tool) => <li key={tool}>{tool}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="services-section section-shell" id="services">
          <SectionHeading
            label="HOW I CAN HELP / 04"
            title="Bring me in where delivery crosses boundaries."
            description="Useful for hiring teams building core capability and clients who need senior ownership of a difficult system problem."
          />
          <div className="services-grid">
            {services.map((service, index) => (
              <article key={service.reference} data-reveal="rise" style={revealDelay(index * 70)}>
                <span>{service.reference}</span>
                <h3>{service.title}</h3>
                <p>{service.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="about section-shell" id="about">
          <SectionHeading label="ABOUT / 05" title="Engineering with operational context." />
          <div className="about-grid">
            <div className="about-copy" data-reveal="rise">
              <p className="about-lede">
                I&apos;m Muhammad Khalili Kamal, a senior full-stack engineer based in Cyberjaya.
              </p>
              <p>
                Over more than seven years, I have built systems across payments, government platforms, enterprise operations, property technology, HR, and sensitive client-data workflows. I am strongest when a product needs someone who can connect business reality to architecture and stay accountable through production delivery.
              </p>
            </div>
            <ol className="principle-list">
              {workingPrinciples.map((principle, index) => (
                <li key={principle} data-reveal="from-right" style={revealDelay(index * 70)}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {principle}
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="contact section-shell" id="contact" aria-labelledby="contact-title">
          <div className="contact-copy" data-reveal="rise">
            <span className="section-label">NEXT CONVERSATION / 06</span>
            <h2 id="contact-title">Need senior ownership of a difficult system?</h2>
            <p>
              Tell me what is fragile, delayed, or difficult to explain. We can start from the real operational problem and work toward the right technical shape.
            </p>
            <div className="contact-actions">
              <a className="button button-light" href={`mailto:${profile.email}`}>{profile.email} ↗</a>
              <a className="button button-outline-light" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
              <a className="button button-outline-light" href={profile.resumeUrl} download="muhammad-khalili-kamal-resume.pdf">Download resume ↓</a>
            </div>
          </div>
          <aside data-reveal="from-right" style={revealDelay(100)}>
            <span className="reference">CURRENT POSITIONING</span>
            <strong>Senior Full-Stack Engineer</strong>
            <p>Cloud platforms · integrations · automation</p>
            <p>Cyberjaya, Malaysia</p>
          </aside>
        </section>
      </main>

      <footer className="site-footer">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>Senior Full-Stack Engineer · Cyberjaya</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </>
  );
}
