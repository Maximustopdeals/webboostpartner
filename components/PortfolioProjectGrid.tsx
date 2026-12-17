"use client";

import { useState } from "react";
import ProjectCard from "@/components/ProjectCard";
import type { Project } from "@/data/projects";

type Filter = "alles" | "kraamzorg" | "overig";

interface PortfolioProjectGridProps {
  projects: Project[];
}

const filters: { value: Filter; label: string }[] = [
  { value: "alles", label: "Alle projecten" },
  { value: "kraamzorg", label: "Kraamzorg" },
  { value: "overig", label: "Overige branches" },
];

export default function PortfolioProjectGrid({
  projects,
}: PortfolioProjectGridProps) {
  const [activeFilter, setActiveFilter] = useState<Filter>("alles");

  const visibleProjects =
    activeFilter === "alles"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <div>
      {/* Projectoverzicht en filters */}
      <div className="mb-10 flex flex-col gap-6 border-b border-border-subtle pb-7 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="mb-2 font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-brand">
            Portfolio
          </p>

          <h2 className="font-serif text-3xl leading-tight tracking-tight text-foreground sm:text-4xl">
            Een selectie van mijn werk
          </h2>

          <p className="mt-3 max-w-xl font-sans text-sm leading-relaxed text-foreground-muted">
            Verschillende ondernemers, verschillende wensen. Elk project
            krijgt een uitstraling en website die bij de onderneming passen.
          </p>
        </div>

        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filter projecten op branche"
        >
          {filters.map((filter) => {
            const active = activeFilter === filter.value;

            return (
              <button
                key={filter.value}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveFilter(filter.value)}
                className={`min-h-10 border px-4 py-2 font-sans text-xs font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accessible focus-visible:ring-offset-2 ${
                  active
                    ? "border-brand bg-brand text-white"
                    : "border-border-subtle bg-background text-foreground-muted hover:border-brand hover:text-brand"
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Aantal projecten */}
      <div className="mb-6 flex items-center justify-between gap-4">
        <p
          className="font-sans text-xs text-foreground-muted"
          aria-live="polite"
        >
          {visibleProjects.length}{" "}
          {visibleProjects.length === 1 ? "project" : "projecten"}
        </p>

        {activeFilter !== "alles" && (
          <button
            type="button"
            onClick={() => setActiveFilter("alles")}
            className="font-sans text-xs font-semibold text-brand underline underline-offset-4 transition-colors hover:text-brand-hover"
          >
            Toon alle projecten
          </button>
        )}
      </div>

      {/* Compact raster */}
      <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 xl:gap-8">
        {visibleProjects.map((project, index) => (
          <ProjectCard
            key={project.slug}
            project={project}
            priority={activeFilter === "alles" && index === 0}
          />
        ))}
      </div>
    </div>
  );
}
