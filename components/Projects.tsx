"use client";

import { useState } from "react";
import type { Project } from "@/lib/types";
import { ProjectCard } from "./ProjectCard";

const PER_ROW = 3;

export function Projects({ projects }: { projects: Project[] }) {
  const [showAll, setShowAll] = useState(false);
  const featured = projects.filter((project) => project.featured);
  const ordered = [...featured, ...projects.filter((project) => !project.featured)];
  // Fill the last row, so the closed grid never ends with a gap.
  const shown = Math.max(1, Math.ceil(featured.length / PER_ROW)) * PER_ROW;

  return (
    <section id="projects" className="projects on-black wrap">
      <h2 className="display">Projects</h2>
      <div id="project-grid" className="project-grid">
        {ordered.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            hidden={index >= shown && !showAll}
          />
        ))}
      </div>
      {ordered.length > shown && (
        <button
          type="button"
          className="button"
          aria-expanded={showAll}
          aria-controls="project-grid"
          onClick={(event) => {
            const button = event.currentTarget;
            setShowAll(!showAll);
            // Closing shortens the page a lot, so keep the person at the button.
            if (showAll) {
              requestAnimationFrame(() =>
                button.scrollIntoView({ block: "center", behavior: "instant" }),
              );
            }
          }}
        >
          {showAll ? "Show fewer projects" : `See all ${projects.length} projects`}
        </button>
      )}
    </section>
  );
}
