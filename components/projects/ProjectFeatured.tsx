import { ArrowUpRight, Gamepad2, Code2 } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { getTranslations } from "next-intl/server";
import Image from "next/image";

import { projects, featuredProject } from "@/app/[locale]/data/projects";

type FeaturedProjectProps = {
  label: string;
  viewProject: string;
};

export default async function FeaturedProject({
  label,
  viewProject,
}: FeaturedProjectProps) {
  const project = projects.find((item) => item.id === featuredProject);

  const t = await getTranslations("ProjectData");

  // In case the featured project ID doesn't exist
  if (!project) return null;

  return (
    <section className="overflow-hidden rounded-3xl border border-(--foreground)/10 bg-white dark:bg-white/[0.03]">
      <div className="grid lg:grid-cols-2">
        {/* Project visual */}
        <div className="relative flex min-h-64 items-center justify-center overflow-hidden bg-(--foreground)/5 lg:min-h-96">
          {project.imageSrc ? (
            <Image
              src={project.imageSrc}
              alt={project.imageAlt ?? t(project.title)}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          ) : (
            <div className="text-(--accent) [&_svg]:h-24 [&_svg]:w-24">
              {project.icon ??
                (project.category === "game" ? <Gamepad2 /> : <Code2 />)}
            </div>
          )}
        </div>

        {/* Project information */}
        <div className="flex flex-col justify-center p-7 sm:p-10">
          <span className="mb-5 text-sm font-semibold uppercase tracking-widest text-(--accent)">
            {label}
          </span>

          <h2 className="mb-4 font-bold text-3xl sm:text-4xl">
            {t(project.title)}
          </h2>

          <p className="mb-6 leading-7 text-(--foreground)/60">
            {t(project.description)}
          </p>

          <div className="flex flex-wrap gap-2 mb-6">
            {project.technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-lg border border-(--foreground)/10 px-3 py-1.5 text-xs"
              >
                {technology}
              </span>
            ))}
          </div>

          <Link
            href={project.href}
            className="inline-flex w-fit items-center gap-2 rounded-xl bg-(--accent) px-5 py-3 text-sm font-medium text-white transition-opacity hover:opacity-85"
          >
            {viewProject}
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}
