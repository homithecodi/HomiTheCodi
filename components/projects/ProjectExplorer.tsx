"use client";

import { useMemo, useState } from "react";
import ProjectFilters, { type ProjectFilterLabels } from "./ProjectFilters";
import ProjectGrid from "./ProjectGrid";
import type { Project, ProjectCategory, ProjectStatus } from "./ProjectTypes";

type ProjectExplorerProps = {
  projects: Project[];
  labels: ProjectFilterLabels;
  emptyMessage: string;
};

export default function ProjectExplorer({
  projects,
  labels,
  emptyMessage,
}: ProjectExplorerProps) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<ProjectCategory | "all">("all");
  const [status, setStatus] = useState<ProjectStatus | "all">("all");
  const [technology, setTechnology] = useState("");

  const technologies = useMemo(
    () =>
      [...new Set(projects.flatMap((project) => project.technologies))].sort(),
    [projects],
  );

  const filteredProjects = useMemo(() => {
    const query = search.toLowerCase().trim();

    return projects.filter((project) => {
      const matchesSearch =
        !query ||
        project.title.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        project.technologies.some((item) => item.toLowerCase().includes(query));

      const matchesCategory =
        category === "all" || project.category === category;

      const matchesStatus = status === "all" || project.status === status;

      const matchesTechnology =
        !technology || project.technologies.includes(technology);

      return (
        matchesSearch && matchesCategory && matchesStatus && matchesTechnology
      );
    });
  }, [projects, search, category, status, technology]);

  return (
    <div className="space-y-8">
      <ProjectFilters
        search={search}
        onSearchChange={setSearch}
        category={category}
        onCategoryChange={setCategory}
        status={status}
        onStatusChange={setStatus}
        technologies={technologies}
        selectedTechnology={technology}
        onTechnologyChange={setTechnology}
        labels={labels}
      />

      {filteredProjects.length > 0 ? (
        <ProjectGrid projects={filteredProjects} />
      ) : (
        <div className="rounded-2xl border border-dashed border-(--foreground)/20 py-20 text-center text-(--foreground)/50">
          {emptyMessage}
        </div>
      )}

      <p className="text-sm text-(--foreground)/50">
        {filteredProjects.length} projects
      </p>
    </div>
  );
}
