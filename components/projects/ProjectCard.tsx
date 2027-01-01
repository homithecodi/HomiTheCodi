"use-client";

import { ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { Project, ProjectSize } from "./ProjectTypes";
import { useTranslations } from "next-intl";
import Image from "next/image";

type ProjectCardProps = {
  project: Project;
};

const sizeClasses: Record<ProjectSize, string> = {
  "1x1": "col-span-1 row-span-1",
  "1x2": "col-span-1 row-span-1 sm:row-span-2",
  "2x1": "col-span-1 row-span-1 sm:col-span-2",
  "2x2": "col-span-1 row-span-1 sm:col-span-2 sm:row-span-2",
  "3x2": "col-span-1 row-span-1 sm:col-span-2 sm:row-span-2 lg:col-span-3",
  "3x3":
    "col-span-1 row-span-1 sm:col-span-2 sm:row-span-2 lg:col-span-3 lg:row-span-3",
};

const statusStyles = {
  completed: "bg-emerald-500/10 text-emerald-600",
  "in-development": "bg-blue-500/10 text-blue-600",
  experimental: "bg-amber-500/10 text-amber-600",
  archived: "bg-gray-500/10 text-gray-500",
};

export default function ProjectCard({ project }: ProjectCardProps) {
  const t1 = useTranslations("ProjectCard");
  const t2 = useTranslations("ProjectData");

  return (
    <article className={`${sizeClasses[project.size]} group min-h-44`}>
      <Link
        href={project.href}
        className="relative flex h-full min-h-44 flex-col overflow-hidden rounded-2xl border border-(--foreground)/10 bg-white dark:bg-white/[0.03] transition-all duration-300 hover:-translate-y-1 hover:border-(--accent)/50 hover:shadow-xl hover:shadow-black/5"
      >
        {/* Project image or icon */}
        <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-(--foreground)/5">
          {project.imageSrc ? (
            <Image
              className="object-cover group-hover:scale-105 transition duration-500"
              src={project.imageSrc}
              alt={`${project.imageAlt}`}
              fill
              placeholder="blur"
              blurDataURL="..."
            />
          ) : (
            <div className="text-(--accent) transition-transform duration-500 group-hover:scale-110">
              {project.icon}
            </div>
          )}

          <span className="top-3 absolute bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-white text-xs end-3">
            {t2(project.year)}
          </span>
        </div>

        {/* Project information */}
        <div className="p-5">
          <div className="flex justify-between items-start gap-3 mb-2">
            <h3 className="font-semibold">{t2(project.title)}</h3>
            <ArrowUpRight
              size={18}
              className="shrink-0 text-(--foreground)/40 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-(--accent)"
            />
          </div>

          <p className="mb-4 line-clamp-2 text-sm text-(--foreground)/60">
            {t2(project.description)}
          </p>

          <div className="flex flex-wrap gap-2 mb-3">
            {project.technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-md bg-(--foreground)/5 px-2 py-1 text-xs text-(--foreground)/70"
              >
                {technology}
              </span>
            ))}
          </div>

          <span
            className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[project.status]}`}
          >
            {t1(`statuses.${project.status}`)}
          </span>
        </div>
      </Link>
    </article>
  );
}
