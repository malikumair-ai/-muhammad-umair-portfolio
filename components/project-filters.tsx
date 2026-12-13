"use client";

import { useMemo, useState } from "react";
import type { ProjectCategory, ProjectSummary } from "@/lib/projects";
import { categoryLabel } from "@/lib/project-labels";
import { cn } from "@/lib/cn";
import { ProjectRow } from "@/components/project-row";

type CategoryFilter = "all" | ProjectCategory;

export function ProjectFilters({ projects }: { projects: ProjectSummary[] }) {
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [tech, setTech] = useState("all");

  const categories = useMemo(() => {
    const present = Array.from(new Set(projects.map((project) => project.category)));
    return ["all", ...present] as CategoryFilter[];
  }, [projects]);

  const techs = useMemo(() => {
    return Array.from(new Set(projects.flatMap((project) => project.tech))).sort(
      (a, b) => a.localeCompare(b),
    );
  }, [projects]);

  const filtered = useMemo(() => {
    return projects.filter((project) => {
      const categoryMatch = category === "all" || project.category === category;
      const techMatch = tech === "all" || project.tech.includes(tech);
      return categoryMatch && techMatch;
    });
  }, [category, projects, tech]);

  return (
    <div className="project-filter-area">
      <div className="filter-row">
        <div className="filter-group" role="group" aria-label="Filter by category">
          {categories.map((value) => (
            <button
              key={value}
              type="button"
              className={cn("filter-button", category === value && "is-active")}
              aria-pressed={category === value}
              onClick={() => setCategory(value)}
            >
              {value === "all" ? "All work" : categoryLabel(value)}
            </button>
          ))}
        </div>
      </div>

      <div className="filter-row filter-row-scroll">
        <div className="filter-group" role="group" aria-label="Filter by technology">
          <button
            type="button"
            className={cn("filter-button filter-button-small", tech === "all" && "is-active")}
            aria-pressed={tech === "all"}
            onClick={() => setTech("all")}
          >
            All technologies
          </button>
          {techs.map((item) => (
            <button
              key={item}
              type="button"
              className={cn(
                "filter-button filter-button-small",
                tech === item && "is-active",
              )}
              aria-pressed={tech === item}
              onClick={() => setTech(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <p className="filter-count" aria-live="polite">
        {filtered.length} {filtered.length === 1 ? "project" : "projects"}
      </p>

      {filtered.length > 0 ? (
        <div className="project-list">
          {filtered.map((project) => (
            <ProjectRow key={project.slug} project={project} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <p>No projects match those filters.</p>
          <button
            type="button"
            className="text-link"
            onClick={() => {
              setCategory("all");
              setTech("all");
            }}
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
