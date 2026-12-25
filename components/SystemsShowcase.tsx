"use client";

import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "motion/react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import type { SelectedProject, SystemCategory } from "../content/portfolio";
import { ArchitectureFlow } from "./ArchitectureFlow";

type FilterValue = "all" | SystemCategory;

function SystemChapter({
  project,
  reversed,
  onInspect,
}: {
  project: SelectedProject;
  reversed: boolean;
  onInspect: (project: SelectedProject, trigger: HTMLElement | null) => void;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const visualY = useTransform(scrollYProgress, [0, 1], [24, -24]);
  const visualScale = useTransform(scrollYProgress, [0, 0.45, 1], [0.96, 1.0, 0.98]);

  return (
    <motion.article
      ref={ref}
      layout
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97, y: -12 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.58, ease: [0.16, 1, 0.3, 1] }}
      className={`system-chapter ${reversed ? "is-reversed" : ""}`}
      data-accent={project.accent}
    >
      <div className="chapter-copy">
        <div className="chapter-top">
          <span className="chapter-meta">
            {project.employer} · {project.period}
          </span>
          <span className={`badge badge-${project.accent}`}>
            {project.badge}
          </span>
        </div>

        <h3 className="chapter-title">{project.title}</h3>

        <div className="chapter-metric">
          <span className="chapter-metric-val">{project.metric.value}</span>
          <span className="chapter-metric-label">{project.metric.label}</span>
        </div>

        <p className="chapter-impact">{project.impact}</p>

        <div className="chapter-bottom">
          <p className="chapter-stack" aria-label={`${project.title} core stack`}>
            {project.coreStack.join("  ·  ")}
          </p>

          <button
            type="button"
            className="inspect-btn"
            onClick={(e) => onInspect(project, e.currentTarget)}
          >
            <span>Inspect architecture</span>
            <svg
              width="16"
              height="16"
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
        </div>
      </div>

      <motion.div
        className="chapter-visual"
        style={{ y: visualY, scale: visualScale }}
      >
        <ArchitectureFlow
          projectId={project.id}
          accent={project.accent}
          variant="chapter"
        />
      </motion.div>
    </motion.article>
  );
}

export function SystemsShowcase({ projects }: { projects: SelectedProject[] }) {
  const [filter, setFilter] = useState<FilterValue>("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const isClient = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const counts = {
    all: projects.length,
    ai: projects.filter((p) => p.categories.includes("ai")).length,
    pay: projects.filter((p) => p.categories.includes("pay")).length,
  };

  const filters: { value: FilterValue; label: string; count: number }[] = [
    { value: "all", label: `All (${counts.all})`, count: counts.all },
    { value: "ai", label: `Platforms & AI (${counts.ai})`, count: counts.ai },
    { value: "pay", label: `Payments & Gov (${counts.pay})`, count: counts.pay },
  ];

  const visibleProjects =
    filter === "all"
      ? projects
      : projects.filter((project) => project.categories.includes(filter));

  const selectedIndex = selectedId
    ? projects.findIndex((p) => p.id === selectedId)
    : -1;
  const selected = selectedIndex >= 0 ? projects[selectedIndex] : null;

  function openDrawer(project: SelectedProject, trigger: HTMLElement | null) {
    lastTriggerRef.current = trigger;
    setSelectedId(project.id);
    window.dispatchEvent(
      new CustomEvent("portfolio-accent-shift", { detail: project.accent }),
    );
  }

  function closeDrawer() {
    setSelectedId(null);
    const trigger = lastTriggerRef.current;
    if (trigger) {
      window.requestAnimationFrame(() => trigger.focus());
    }
  }

  function stepProject(delta: number) {
    if (selectedIndex < 0) return;
    const nextIdx = (selectedIndex + delta + projects.length) % projects.length;
    const next = projects[nextIdx];
    setSelectedId(next.id);
    window.dispatchEvent(
      new CustomEvent("portfolio-accent-shift", { detail: next.accent }),
    );
  }

  // Listen for cross-section jump links from the Career timeline
  useEffect(() => {
    function onExternalOpen(e: Event) {
      const id = (e as CustomEvent<string>).detail;
      const target = projects.find((p) => p.id === id);
      if (!target) return;
      setFilter("all");
      lastTriggerRef.current = document.activeElement as HTMLElement | null;
      setSelectedId(target.id);
    }

    window.addEventListener("portfolio-open-project", onExternalOpen);
    return () => {
      window.removeEventListener("portfolio-open-project", onExternalOpen);
    };
  }, [projects]);

  // Modal scroll lock, Escape, Prev/Next Arrow keys, and Tab focus trap
  useEffect(() => {
    if (!selected) return;
    document.documentElement.classList.add("drawer-open");
    const mainEl = document.getElementById("main-content");
    const headerEl = document.querySelector<HTMLElement>(".site-header");
    if (mainEl) mainEl.setAttribute("inert", "");
    if (headerEl) headerEl.setAttribute("inert", "");

    const focusTimer = window.setTimeout(() => closeBtnRef.current?.focus(), 40);

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        setSelectedId(null);
        const trigger = lastTriggerRef.current;
        if (trigger) {
          window.requestAnimationFrame(() => trigger.focus());
        }
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        setSelectedId((cur) => {
          const idx = projects.findIndex((p) => p.id === cur);
          return projects[(idx + 1 + projects.length) % projects.length].id;
        });
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        setSelectedId((cur) => {
          const idx = projects.findIndex((p) => p.id === cur);
          return projects[(idx - 1 + projects.length) % projects.length].id;
        });
      } else if (e.key === "Tab" && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.documentElement.classList.remove("drawer-open");
      if (mainEl) mainEl.removeAttribute("inert");
      if (headerEl) headerEl.removeAttribute("inert");
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selected, projects]);

  return (
    <section id="systems" aria-labelledby="systems-title">
      <div className="section-head">
        <div>
          <h2 id="systems-title">Shipped systems &amp; architecture</h2>
          <p className="section-sub">
            Live architectural blueprints of production platforms across healthcare, fintech, and national infrastructure.
          </p>
        </div>

        <div className="filter-bar" role="group" aria-label="Filter shipped systems">
          {filters.map((item) => {
            const active = filter === item.value;
            return (
              <button
                key={item.value}
                type="button"
                className="filter-btn"
                aria-pressed={active}
                onClick={() => setFilter(item.value)}
              >
                {active ? (
                  <motion.span
                    layoutId="systems-filter-pill"
                    className="filter-btn-bg"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    aria-hidden="true"
                  />
                ) : null}
                <span className="filter-btn-label">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {visibleProjects.length} shipped{" "}
        {visibleProjects.length === 1 ? "system" : "systems"}.
      </p>

      <div className="systems-chapters">
        <AnimatePresence mode="popLayout" initial={false}>
          {visibleProjects.map((project, idx) => (
            <SystemChapter
              key={project.id}
              project={project}
              reversed={idx % 2 === 1}
              onInspect={openDrawer}
            />
          ))}
        </AnimatePresence>
      </div>

      {isClient
        ? createPortal(
            <AnimatePresence>
              {selected ? (
                <motion.div
                  key="drawer-backdrop"
                  className="drawer-backdrop"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  onClick={closeDrawer}
                >
                <motion.div
                  ref={panelRef}
                  key="drawer-panel"
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="drawer-project-title"
                  className="drawer-panel"
                  data-accent={selected.accent}
                  initial={{ opacity: 0, x: 44, scale: 0.94, filter: "blur(10px)" }}
                  animate={{ opacity: 1, x: 0, scale: 1, filter: "blur(0px)" }}
                  exit={{ opacity: 0, x: 36, scale: 0.95, filter: "blur(8px)" }}
                  transition={{ type: "spring", stiffness: 320, damping: 30, mass: 0.9 }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={selected.id}
                      className="drawer-content-flow"
                      initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
                      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="drawer-header">
                        <div>
                          <div className="drawer-meta">
                            <span className="drawer-counter">
                              {selected.index} / {String(projects.length).padStart(2, "0")}
                            </span>
                            <span>
                              {selected.employer} · {selected.period}
                            </span>
                            <span className={`badge badge-${selected.accent}`}>
                              {selected.badge}
                            </span>
                          </div>
                          <h3 id="drawer-project-title" className="drawer-title">
                            {selected.title}
                          </h3>
                        </div>

                        <button
                          ref={closeBtnRef}
                          type="button"
                          className="drawer-close"
                          aria-label="Close architecture drawer"
                          onClick={closeDrawer}
                        >
                          <svg
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="M18 6 6 18" />
                            <path d="m6 6 12 12" />
                          </svg>
                        </button>
                      </div>

                      <ArchitectureFlow
                        projectId={selected.id}
                        accent={selected.accent}
                        variant="drawer"
                      />

                      <div className="drawer-section">
                        <span className="drawer-label">Role &amp; Scope</span>
                        <p className="drawer-role">{selected.role}</p>
                      </div>

                      <div className="drawer-section">
                        <span className="drawer-label">Engineering Architecture</span>
                        <ul className="drawer-list">
                          {selected.architecture.map((point) => (
                            <li key={point}>{point}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="drawer-section">
                        <span className="drawer-label">Key Design Decisions</span>
                        <ul className="drawer-list">
                          {selected.decisions.map((decision) => (
                            <li key={decision}>{decision}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="drawer-section">
                        <span className="drawer-label">Production Stack</span>
                        <ul className="pill-list" aria-label={`${selected.title} production stack`}>
                          {selected.technologies.map((tech) => (
                            <li key={tech}>{tech}</li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  </AnimatePresence>

                  <div className="drawer-nav-footer">
                    <button
                      type="button"
                      className="drawer-step-btn"
                      onClick={() => stepProject(-1)}
                    >
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M19 12H5" />
                        <path d="m12 19-7-7 7-7" />
                      </svg>
                      <span>Previous</span>
                    </button>
                    <button
                      type="button"
                      className="drawer-step-btn"
                      onClick={() => stepProject(1)}
                    >
                      <span>Next system</span>
                      <svg
                        width="15"
                        height="15"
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
                  </div>
                </motion.div>
              </motion.div>
              ) : null}
            </AnimatePresence>,
            document.body,
          )
        : null}
    </section>
  );
}
