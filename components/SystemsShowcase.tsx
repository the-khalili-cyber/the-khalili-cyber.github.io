"use client";

import { useState } from "react";
import type { SelectedProject, SystemCategory } from "../content/portfolio";

type FilterValue = "all" | SystemCategory;

const FILTERS: { value: FilterValue; label: string }[] = [
  { value: "all", label: "All (4)" },
  { value: "ai", label: "Platforms & AI" },
  { value: "pay", label: "Payments & Gov" },
];

export function SystemsShowcase({ projects }: { projects: SelectedProject[] }) {
  const [filter, setFilter] = useState<FilterValue>("all");

  const visibleProjects =
    filter === "all"
      ? projects
      : projects.filter((project) => project.categories.includes(filter));

  return (
    <section id="systems" aria-labelledby="systems-title" data-reveal="rise">
      <div className="section-head">
        <div>
          <span className="section-kicker">01 / Shipped Systems</span>
          <h2 id="systems-title">Production architecture &amp; impact</h2>
        </div>

        <div className="filter-bar" role="group" aria-label="Filter shipped systems">
          {FILTERS.map((item) => (
            <button
              key={item.value}
              type="button"
              className="filter-btn"
              aria-pressed={filter === item.value}
              onClick={() => setFilter(item.value)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="systems-grid">
        {visibleProjects.map((project) => (
          <article
            key={project.id}
            className="lum-card system-card"
            data-accent={project.accent}
          >
            <div>
              <div className="system-meta">
                <span>
                  {project.employer} · {project.period}
                </span>
                <span
                  className={
                    project.accent === "emerald"
                      ? "badge badge-emerald"
                      : "badge badge-cyan"
                  }
                >
                  {project.badge}
                </span>
              </div>
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
            </div>

            <ul className="pill-list" aria-label={`${project.title} technologies`}>
              {project.technologies.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
