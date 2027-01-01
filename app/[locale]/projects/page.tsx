import { getTranslations } from "next-intl/server";
import { Gamepad2 } from "lucide-react";

import ProjectFeatured from "@/components/projects/ProjectFeatured";
import ProjectExplorer from "@/components/projects/ProjectExplorer";
import type { Project } from "@/components/projects/ProjectTypes";
import { projects } from "../data/projects";

export default async function ProjectsPage() {
  const t = await getTranslations("ProjectsPage");

  const featuredProject: Project = {
    id: "featured",
    title: "Project Vanguard",
    description: "A strategy game developed with Godot.",
    category: "game",
    status: "in-development",
    technologies: ["Godot", "GDScript", "3D"],
    year: "2026",
    href: "/projects/vanguard",
    size: "3x3",
    icon: <Gamepad2 size={80} />,
  };

  return (
    <main className="space-y-16 mx-auto px-6 py-16 max-w-7xl">
      {/* Introduction */}
      <section className="max-w-2xl">
        <span className="text-sm font-semibold uppercase tracking-widest text-(--accent)">
          {t("eyebrow")}
        </span>

        <h1 className="mt-4 font-bold text-4xl sm:text-5xl">{t("title")}</h1>

        <p className="mt-5 leading-7 text-(--foreground)/60">
          {t("description")}
        </p>
      </section>

      {/* Featured project */}
      <ProjectFeatured label={t("featured")} viewProject={t("viewProject")} />

      {/* Project collection */}
      <section className="space-y-8">
        <div>
          <h2 className="font-bold text-2xl">{t("collectionTitle")}</h2>
          <p className="mt-2 text-(--foreground)/60">
            {t("collectionDescription")}
          </p>
        </div>

        <ProjectExplorer
          projects={projects}
          emptyMessage={t("empty")}
          labels={{
            search: t("search"),
            all: t("all"),
            games: t("games"),
            software: t("software"),
            clear: t("clear"),
            statuses: {
              completed: t("statuses.completed"),
              "in-development": t("statuses.in-development"),
              experimental: t("statuses.experimental"),
              archived: t("statuses.archived"),
            },
          }}
        />
      </section>
    </main>
  );
}
