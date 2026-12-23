"use client";

import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { ThemeToggle } from "./ThemeToggle";

const NAV_ITEMS = [
  { id: "systems", label: "Systems", href: "#systems" },
  { id: "career", label: "Career", href: "#career" },
  { id: "stack", label: "Stack", href: "#stack" },
] as const;

export function SiteNav({
  name,
  handle,
  resumeUrl,
}: {
  name: string;
  handle: string;
  resumeUrl: string;
}) {
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const sections = NAV_ITEMS.map((i) => document.getElementById(i.id)).filter(
      Boolean,
    ) as HTMLElement[];
    if (sections.length === 0 || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        } else if (window.scrollY < 260) {
          setActiveId(null);
        }
      },
      {
        rootMargin: "-25% 0px -45% 0px",
        threshold: [0.1, 0.35, 0.6],
      },
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="site-header">
      <div className="nav-inner">
        <a className="brand" href="#top" aria-label={`${name}, home`}>
          <span className="brand-mark" aria-hidden="true" />
          <span>khalili.</span>
          <span className="brand-handle">{handle}</span>
        </a>

        <nav className="site-nav" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                className={`nav-link ${isActive ? "is-active" : ""}`}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
              >
                {isActive ? (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="nav-link-bg"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    aria-hidden="true"
                  />
                ) : null}
                <span className="nav-link-label">{item.label}</span>
              </a>
            );
          })}
          <ThemeToggle />
          <a
            className="nav-resume"
            href={resumeUrl}
            download="muhammad-khalili-kamal-resume.pdf"
          >
            <span>Resume</span>
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 5v14" />
              <path d="m19 12-7 7-7-7" />
            </svg>
          </a>
        </nav>
      </div>
    </header>
  );
}
