"use client";

import { Search, X } from "lucide-react";
import type { ProjectCategory, ProjectStatus } from "./ProjectTypes";

export type ProjectFilterLabels = {
  search: string;
  all: string;
  games: string;
  software: string;
  statuses: Record<ProjectStatus, string>;
  clear: string;
};

type ProjectFiltersProps = {
  search: string;
  onSearchChange: (value: string) => void;
  category: ProjectCategory | "all";
  onCategoryChange: (value: ProjectCategory | "all") => void;
  status: ProjectStatus | "all";
  onStatusChange: (value: ProjectStatus | "all") => void;
  technologies: string[];
  selectedTechnology: string;
  onTechnologyChange: (value: string) => void;
  labels: ProjectFilterLabels;
};

export default function ProjectFilters({
  search,
  onSearchChange,
  category,
  onCategoryChange,
  status,
  onStatusChange,
  technologies,
  selectedTechnology,
  onTechnologyChange,
  labels,
}: ProjectFiltersProps) {
  const filterButton = (active: boolean) =>
    `rounded-full px-4 py-2 text-sm transition-colors ${
      active
        ? "bg-(--accent) text-white"
        : "border border-(--foreground)/10 hover:border-(--accent)/50"
    }`;

  return (
    <div className="space-y-4">
      {/* Search */}
      <div className="relative">
        <Search
          size={18}
          className="absolute start-4 top-1/2 -translate-y-1/2 text-(--foreground)/40"
        />

        <input
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder={labels.search}
          className="w-full rounded-xl border border-(--foreground)/10 bg-transparent py-3 ps-11 pe-11 outline-none transition-colors focus:border-(--accent)"
        />

        {search && (
          <button
            type="button"
            onClick={() => onSearchChange("")}
            className="top-1/2 absolute -translate-y-1/2 end-4"
            aria-label="Clear search"
          >
            <X size={18} />
          </button>
        )}
      </div>

      {/* Categories */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => onCategoryChange("all")}
          className={filterButton(category === "all")}
        >
          {labels.all}
        </button>

        <button
          onClick={() => onCategoryChange("software")}
          className={filterButton(category === "software")}
        >
          {labels.software}
        </button>

        <button
          onClick={() => onCategoryChange("game")}
          className={filterButton(category === "game")}
        >
          {labels.games}
        </button>
      </div>

      {/* Status */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => onStatusChange("all")}
          className={filterButton(status === "all")}
        >
          {labels.all}
        </button>

        {(Object.keys(labels.statuses) as ProjectStatus[]).map((item) => (
          <button
            key={item}
            onClick={() => onStatusChange(item)}
            className={filterButton(status === item)}
          >
            {labels.statuses[item]}
          </button>
        ))}
      </div>

      {/* Technologies */}
      {technologies.length > 0 && (
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => onTechnologyChange("")}
            className={filterButton(selectedTechnology === "")}
          >
            {labels.all}
          </button>

          {technologies.map((technology) => (
            <button
              key={technology}
              onClick={() =>
                onTechnologyChange(
                  selectedTechnology === technology ? "" : technology,
                )
              }
              className={filterButton(selectedTechnology === technology)}
            >
              {technology}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
