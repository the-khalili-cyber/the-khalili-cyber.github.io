"use client";

import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from "motion/react";
import { useRef, useState } from "react";
import { TimelineRocket } from "./TimelineRocket";
import type {
  CredentialItem,
  ExperienceEntry,
  ExperienceEra,
} from "../content/portfolio";

const ERA_ORDER: ExperienceEra[] = [
  "AI & Regulated Platforms",
  "Enterprise & Product Scale",
  "GovTech & Foundations",
];

function openLinkedProject(projectId: string) {
  window.dispatchEvent(
    new CustomEvent("portfolio-open-project", { detail: projectId }),
  );
}

export function CareerTimeline({
  experience,
  credentials,
}: {
  experience: ExperienceEntry[];
  credentials: CredentialItem[];
}) {
  const [expandedKeys, setExpandedKeys] = useState<string[]>([
    `${experience[0].employer}-${experience[0].period}`,
  ]);

  const timelineRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 65%"],
  });
  const spineScale = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const allKeys = experience.map((e) => `${e.employer}-${e.period}`);
  const allExpanded = expandedKeys.length === allKeys.length;

  function toggleKey(key: string) {
    setExpandedKeys((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key],
    );
  }

  function toggleAll() {
    setExpandedKeys(allExpanded ? [allKeys[0]] : allKeys);
  }

  return (
    <section id="career" aria-labelledby="career-title">
      <div className="section-head">
        <div>
          <h2 id="career-title">7+ years across enterprise, govtech &amp; AI</h2>
          <p className="section-sub">
            A decade of shipping regulated production systems, traced from national payment rails to AI operations.
          </p>
        </div>

        <button
          type="button"
          className="filter-btn timeline-toggle-all"
          onClick={toggleAll}
        >
          <span className="filter-btn-label">
            {allExpanded ? "Collapse all" : "Expand all roles"}
          </span>
        </button>
      </div>

      <div ref={timelineRef} className="timeline-root">
        <div className="timeline-spine-wrap" aria-hidden="true">
          <div className="timeline-spine-track">
            <motion.div
              className="timeline-spine-fill"
              style={{ scaleY: spineScale }}
            />
          </div>
          <TimelineRocket progress={spineScale} />
        </div>

        {ERA_ORDER.map((era) => {
          const items = experience.filter((entry) => entry.era === era);
          if (items.length === 0) return null;
          const anchorYear = items[0].year;

          return (
            <div className="timeline-era" key={era}>
              <div className="timeline-era-rail">
                <div className="timeline-era-sticky">
                  <span className="timeline-era-year">{anchorYear}</span>
                  <span className="timeline-era-name">{era}</span>
                </div>
              </div>

              <div className="timeline-era-entries">
                {items.map((entry, idx) => {
                  const key = `${entry.employer}-${entry.period}`;
                  const isOpen = expandedKeys.includes(key);
                  const panelId = `career-panel-${key
                    .toLowerCase()
                    .replace(/[^a-z0-9]+/g, "-")}`;

                  return (
                    <motion.div
                      key={key}
                      className={`timeline-entry ${isOpen ? "is-open" : ""}`}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{
                        duration: 0.45,
                        delay: idx * 0.06,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    >
                      <span
                        className={`timeline-node ${entry.current ? "is-current" : ""}`}
                        aria-hidden="true"
                      />

                      <button
                        type="button"
                        className="timeline-trigger"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleKey(key)}
                      >
                        <span className="timeline-trigger-main">
                          <span className="timeline-role">{entry.title}</span>
                          <span className="timeline-employer">
                            {entry.employer} · {entry.location}
                          </span>
                        </span>

                        <span className="timeline-trigger-right">
                          <span className="timeline-period">{entry.period}</span>
                          <motion.span
                            className={`timeline-chevron ${isOpen ? "is-open" : ""}`}
                            animate={{ rotate: isOpen ? 45 : 0 }}
                            whileHover={{ scale: 1.09 }}
                            whileTap={{ scale: 0.9 }}
                            transition={{ type: "spring", stiffness: 420, damping: 24 }}
                            aria-hidden="true"
                          >
                            <svg
                              width="16"
                              height="16"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                            >
                              <path d="M12 5v14" />
                              <path d="M5 12h14" />
                            </svg>
                          </motion.span>
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen ? (
                          <motion.div
                            id={panelId}
                            className="timeline-content"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ type: "spring", stiffness: 280, damping: 32, mass: 0.85 }}
                          >
                            <motion.div
                              className="timeline-content-inner"
                              initial={{ opacity: 0, y: -8, filter: "blur(6px)" }}
                              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                              exit={{ opacity: 0, y: -4, filter: "blur(4px)" }}
                              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                            >
                              <p>{entry.summary}</p>
                              {entry.linkedProjects && entry.linkedProjects.length > 0 ? (
                                <div className="timeline-jumps">
                                  {entry.linkedProjects.map((lp) => (
                                    <button
                                      key={lp.id}
                                      type="button"
                                      className="timeline-jump-btn"
                                      onClick={() => openLinkedProject(lp.id)}
                                    >
                                      <span>{lp.label}</span>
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
                                        <path d="M5 12h14" />
                                        <path d="m12 5 7 7-7 7" />
                                      </svg>
                                    </button>
                                  ))}
                                </div>
                              ) : null}
                            </motion.div>
                          </motion.div>
                        ) : null}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      <div className="credentials-ribbon" aria-label="Education and recognition">
        {credentials.map((cred) => (
          <div className="credential-item" key={cred.organization} data-accent={cred.accent}>
            <div className="credential-top">
              <span className="credential-org">{cred.organization}</span>
              <span className={`badge badge-${cred.accent}`}>{cred.period}</span>
            </div>
            <p className="credential-detail">{cred.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
