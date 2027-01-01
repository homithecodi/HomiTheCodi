import { getTranslations } from "next-intl/server";
import { ArrowUpRight, Gamepad2, Code2 } from "lucide-react";
import { Link } from "@/i18n/navigation";
import Image from "next/image";
import { ReactNode } from "react";

// type ProjectCategory = "game" | "software";

type ProjectCardProps = {
  title: string;
  description: string;
  category: string;
  status: string;
  year: string;
  href: string;

  // Optional visual: provide an image OR an icon.
  technologies?: Array<string>;
  imageSrc?: string;
  imageAlt?: string;
  icon?: ReactNode;
  gradient?: string;
};

const statusStyles = {
  completed: "bg-emerald-500/10 text-emerald-600",
  "in-development": "bg-blue-500/10 text-blue-600",
  experimental: "bg-amber-500/10 text-amber-600",
  archived: "bg-gray-500/10 text-gray-500",
};

export default async function SelectedWork({
  title,
  description,
  category,
  status,
  year,
  href,
  technologies,
  imageSrc,
  imageAlt,
  icon,
  gradient = "linear-gradient(135deg, #3979e8, #16a9c5)",
}: ProjectCardProps) {
  const t1 = await getTranslations("ProjectCard");
  const t2 = await getTranslations("ProjectData");

  return (
    <div className="flex-1 group hover:shadow-black/5 hover:shadow-xl border-2 border-(--foreground)/10 hover:border-(--accent) rounded-2xl overflow-hidden transition-all hover:-translate-y-1 duration-300">
      <Link href={href} className="">
        {/* Project visual */}
        <div className="relative aspect-[16/10] overflow-hidden">
          {imageSrc ? (
            <Image
              className="object-cover group-hover:scale-105 transition duration-500"
              src={imageSrc}
              alt={`${imageAlt}`}
              fill
            />
          ) : (
            <div
              className="flex justify-center items-center w-full h-full"
              style={{ background: gradient }}
            >
              <div className="text-white group-hover:scale-110 transition-transform duration-500">
                {icon ??
                  (category === "game" ? (
                    <Gamepad2 size={80} />
                  ) : (
                    <Code2 size={80} />
                  ))}
              </div>
            </div>
          )}

          {/* Category */}
          <span
            dir="ltr"
            className="top-4 left-4 absolute flex justify-center items-center gap-2 bg-black/25 backdrop-blur-md px-3 py-1.5 border border-white/20 rounded-full font-medium text-white text-xs"
          >
            {category === "game" ? <Gamepad2 /> : <Code2 />}
            {t1(`categories.${category}`)}
          </span>

          {/* Year */}
          <span className="right-4 bottom-4 absolute bg-black/25 backdrop-blur-md px-3 py-1.5 rounded-full font-medium text-white text-xs">
            {t2(year)}
          </span>
        </div>

        {/* Project information */}
        <div className="p-6">
          <div className="flex justify-between items-start gap-4 mb-3">
            <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-(--accent) text-xl tracking-tight transition-colors">
              {t2(title)}
            </h3>

            <div className="flex justify-center items-start gap-2">
              <span className="text-sm  text-(--accent) opacity-0 group-hover:opacity-100 transition duration-300">
                {t1("click")}
              </span>
              <ArrowUpRight
                size={20}
                className="mt-1 text-gray-400 group-hover:text-(--accent) transition-all group-hover:-translate-y-1 group-hover:translate-x-1 duration-300 shrink-0"
              />
            </div>
          </div>

          <p className="text-gray-600 dark:text-gray-400 text-sm leading-7">
            {t2(description)}
          </p>

          {/* Project Technologies */}
          <div className="flex justify-start items-start gap-2 my-4">
            {technologies?.map((tech, i) => (
              <div
                key={i}
                className="rounded-md bg-(--foreground)/5 px-2 py-1 text-xs text-(--foreground)/70"
              >
                {tech}
              </div>
            ))}
          </div>
          {/* Project Status */}
          <div
            className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[status]}`}
          >
            {t1(`statuses.${status}`)}
          </div>
        </div>
      </Link>
    </div>
  );
}
