import type { CSSProperties } from "react";
import { HeroDossier } from "../components/HeroDossier";
import { ScrollReveal } from "../components/ScrollReveal";
import { SystemStory } from "../components/SystemStory";
import {
  capabilities,
  operatingThesis,
  principles,
  profile,
  proofPoints,
  reliabilityEvidence,
  systemStories,
  trajectory,
  waysToHelp,
} from "../content/portfolio";

const externalArrow = <span aria-hidden="true">↗</span>;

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
        <a className="wordmark" href="#top" aria-label="Khalili Kamal, home">
          <span>KK</span>
          <span>
            KHALILI KAMAL
            <small>SYSTEMS ENGINEER / CYBERJAYA</small>
          </span>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#help">How I help</a>
          <a href="#work">Work</a>
          <a href="#capabilities">Capabilities</a>
          <a href="#about">About</a>
          <a className="nav-cta" href="#contact">
            Let&apos;s talk
          </a>
        </nav>
      </header>

      <main id="main-content">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="hero-copy">
            <div className="hero-kicker">
              <span>{profile.role}</span>
              <span>{profile.location}</span>
            </div>
            <h1 id="hero-title">{profile.headline}</h1>
            <p className="hero-intro">{profile.introduction}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">
                View system stories <span aria-hidden="true">↓</span>
              </a>
              <a className="button button-secondary" href={`mailto:${profile.email}`}>
                Discuss a problem <span aria-hidden="true">↗</span>
              </a>
            </div>
            <p className="availability">
              <span aria-hidden="true" /> Available for senior, contract,
              fractional, and product-delivery conversations.
            </p>
          </div>
          <HeroDossier />
        </section>

        <section className="proof-strip" aria-label="Experience highlights">
          {proofPoints.map((point, index) => (
            <div key={point.value}>
              <span className="reference">PROOF / {String(index + 1).padStart(2, "0")}</span>
              <strong>{point.value}</strong>
              <p>{point.label}</p>
            </div>
          ))}
        </section>

        <section className="help-section section-shell" id="help">
          <SectionHeading
            label="ENGAGEMENT LEDGER / HOW I HELP"
            title="Ways I can help."
            description="Focused senior support for SMEs, implementation partners, and engineering teams carrying operational or delivery risk. Start with the problem; the right technical shape follows."
          />
          <div className="help-ledger">
            {waysToHelp.map((engagement, index) => (
              <article
                className="help-engagement"
                key={engagement.reference}
                data-reveal="rise"
                style={revealDelay(index * 70)}
              >
                <header>
                  <span className="reference">{engagement.reference}</span>
                  <h3>{engagement.title}</h3>
                </header>
                <div className="help-when">
                  <span className="help-label">BRING ME IN WHEN</span>
                  <p>{engagement.when}</p>
                </div>
                <div className="help-contribution">
                  <span className="help-label">WHAT I TAKE ON</span>
                  <ul>
                    {engagement.contribution.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <footer>
                  <span className="help-label">WHAT YOU GAIN</span>
                  <p>{engagement.result}</p>
                </footer>
              </article>
            ))}
          </div>
          <div className="help-close" data-reveal="from-left">
            <div>
              <span className="reference">STARTING POINT / 00</span>
              <p>
                You do not need a finished specification. A useful first
                conversation starts with where the operation is fragile,
                delayed, or difficult to explain.
              </p>
            </div>
            <a
              className="button button-primary"
              href={`mailto:${profile.email}?subject=System%20delivery%20conversation`}
            >
              Discuss the problem <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>

        <section className="thesis section-shell" aria-labelledby="thesis-title">
          <div className="thesis-lead" data-reveal="rise">
            <span className="section-label">OPERATING THESIS / 01</span>
            <h2 id="thesis-title">
              The system is bigger than the feature list.
            </h2>
            <p>
              My strongest work starts where software crosses operational
              boundaries: data ownership, permissions, integrations, recovery,
              and the people responsible for keeping it running.
            </p>
          </div>
          <ol className="thesis-steps">
            {operatingThesis.map((item, index) => (
              <li
                key={item.reference}
                data-reveal="rise"
                style={revealDelay(index * 70)}
              >
                <span>{item.reference}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="work-section section-shell" id="work">
          <SectionHeading
            label="SELECTED SYSTEM STORIES / 02"
            title="Evidence, decisions, outcomes."
            description="Selected experience is generalized to protect employer and client confidentiality. The focus stays on the operational problem, the engineering boundary, and the verified result."
          />
          <div className="stories-list">
            {systemStories.map((story, index) => (
              <SystemStory story={story} index={index} key={story.id} />
            ))}
          </div>
        </section>

        <section className="reliability section-shell" aria-labelledby="reliability-title">
          <div className="reliability-title" data-reveal="rise">
            <span className="section-label">CROSS-PROJECT FILE / 05</span>
            <h2 id="reliability-title">Production quality is a system story too.</h2>
            <p>
              Reliability work is often invisible when it succeeds. These are
              the practices used to make delivery more observable, repeatable,
              and supportable.
            </p>
          </div>
          <ul>
            {reliabilityEvidence.map((item, index) => (
              <li
                key={item}
                data-reveal="from-right"
                style={revealDelay(Math.min(index * 55, 220))}
              >
                <span>{String(index + 1).padStart(2, "0")}</span>
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="capabilities section-shell" id="capabilities">
          <SectionHeading
            label="CAPABILITY MATRIX / 03"
            title="Useful across the boundaries."
            description="Backend, frontend, cloud, data, testing, and delivery are connected here because the most expensive failures tend to happen between them."
          />
          <div className="capability-grid">
            {capabilities.map((capability, index) => (
              <article
                key={capability.reference}
                data-reveal="rise"
                style={revealDelay((index % 2) * 80)}
              >
                <span className="reference">{capability.reference}</span>
                <h3>{capability.title}</h3>
                <p>{capability.description}</p>
                <ul>
                  {capability.signals.map((signal) => (
                    <li key={signal}>{signal}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="principles section-shell" aria-labelledby="principles-title">
          <div className="principles-heading" data-reveal="rise">
            <span className="section-label">ENGINEERING PRINCIPLES / 04</span>
            <h2 id="principles-title">Four rules for high-trust systems.</h2>
          </div>
          <ol>
            {principles.map((principle, index) => (
              <li
                key={principle.number}
                data-reveal="from-right"
                style={revealDelay(index * 65)}
              >
                <span>{principle.number}</span>
                <div>
                  <h3>{principle.title}</h3>
                  <p>{principle.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="about section-shell" id="about">
          <SectionHeading label="PERSONNEL FILE / 05" title="About Khalili." />
          <div className="about-grid">
            <div className="about-copy" data-reveal="rise">
              <p className="about-lede">
                I&apos;m Muhammad Khalili Kamal, a systems-focused full-stack and
                cloud engineer based in Cyberjaya.
              </p>
              <p>
                Over more than seven years, I have worked across payments,
                government platforms, enterprise operations, property
                technology, HR systems, and sensitive client-data workflows. My
                strongest work happens where software must connect fragmented
                systems, reduce operational risk, and remain understandable to
                the people who run it.
              </p>
              <p>
                I work across backend, frontend, cloud infrastructure, data,
                testing, and delivery because many important failures occur
                between those boundaries. Recently, I have focused on secure
                internal platforms, cloud-native deployment, workflow
                automation, and practical AI connected to real business
                processes.
              </p>
            </div>
            <ol className="trajectory">
              {trajectory.map((item, index) => (
                <li
                  key={item.period}
                  data-reveal="from-right"
                  style={revealDelay(index * 70)}
                >
                  <span>{item.period}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="contact section-shell" id="contact" aria-labelledby="contact-title">
          <div className="contact-mark" aria-hidden="true" data-reveal="scale">
            <span>PROJECT INTAKE</span>
            <strong>OPEN</strong>
          </div>
          <div className="contact-copy" data-reveal="rise">
            <span className="section-label">NEXT CONVERSATION / 06</span>
            <h2 id="contact-title">Bring the messy system problem.</h2>
            <p>
              If you need a senior technical partner to make a workflow safer,
              an integration more dependable, or an internal platform easier to
              operate, tell me where the friction is.
            </p>
            <div className="contact-actions">
              <a className="button button-light" href={`mailto:${profile.email}`}>
                {profile.email} {externalArrow}
              </a>
              <a
                className="button button-outline-light"
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                Connect on LinkedIn {externalArrow}
              </a>
            </div>
          </div>
          <aside data-reveal="from-right" style={revealDelay(100)}>
            <span className="reference">GOOD FIT / SIGNALS</span>
            <ul>
              <li>Operational workflow redesign</li>
              <li>Secure internal or client platforms</li>
              <li>Integration and migration delivery</li>
              <li>Cloud reliability and practical automation</li>
            </ul>
          </aside>
        </section>
      </main>

      <footer className="site-footer">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>Designed as an engineering case file.</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </>
  );
}
