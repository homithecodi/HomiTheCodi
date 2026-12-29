import { getTranslations } from "next-intl/server";
import { ArrowUpRight, Gamepad2, Code2 } from "lucide-react";
import { Link } from "@/i18n/navigation";
import Image from "next/image";

// type ProjectCategory = "game" | "software";

type ProjectCardProps = {
  category: string;
  name: string;
  year: string;
  description: string;

  // Optional visual: provide an image OR an icon.
  imageSrc?: string;
  imageAlt?: string;
  gradient?: string;
  newtab?: boolean;

  link: string;
};

export default async function ProjectCard({
  category,
  name,
  year,
  description,
  imageSrc,
  imageAlt,
  gradient = "linear-gradient(135deg, #3979e8, #16a9c5)",
  newtab = false,
  link,
}: ProjectCardProps) {
  const t = await getTranslations("ProjectCard");

  return (
    <article className="group bg-white dark:bg-white/[0.03] hover:shadow-black/5 hover:shadow-xl border border-black/5 dark:border-white/10 rounded-2xl overflow-hidden transition-all hover:-translate-y-1 duration-300">
      <Link
        href={link}
        target={newtab ? "_blank" : "_self"}
        rel="noopener noreferrer"
        className="block"
      >
        {/* Project visual */}
        <div className="relative aspect-[16/10] overflow-hidden">
          {imageSrc ? (
            <div
              // className="absolute inset-0 group-hover:scale-105 transition-transform duration-500"
              className="object-cover"
            >
              <Image
                className="object-cover group-hover:scale-105 transition duration-500"
                src={imageSrc}
                alt={`${imageAlt}`}
                fill
              />
            </div>
          ) : (
            <div
              className="flex justify-center items-center w-full h-full"
              style={{ background: gradient }}
            >
              <div className="text-white group-hover:scale-110 transition-transform duration-500">
                {category === "game" ? (
                  <Gamepad2 size={80} />
                ) : (
                  <Code2 size={80} />
                )}
              </div>
            </div>
          )}

          {/* Category */}
          <span className="top-4 left-4 absolute flex justify-center items-center gap-2 bg-black/25 backdrop-blur-md px-3 py-1.5 border border-white/20 rounded-full font-medium text-white text-xs">
            {category === "game" ? <Gamepad2 /> : <Code2 />}
            {t(`categories.${category}`)}
          </span>

          {/* Year */}
          <span className="right-4 bottom-4 absolute bg-black/25 backdrop-blur-md px-3 py-1.5 rounded-full font-medium text-white text-xs">
            {year}
          </span>
        </div>

        {/* Project information */}
        <div className="p-6">
          <div className="flex justify-between items-start gap-4 mb-3">
            <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-(--accent) text-xl tracking-tight transition-colors">
              {name}
            </h3>

            <div className="flex justify-center items-start gap-2">
              <span className="text-sm  text-(--accent) opacity-0 group-hover:opacity-100 transition duration-300">
                Click to open
              </span>
              <ArrowUpRight
                size={20}
                className="mt-1 text-gray-400 group-hover:text-(--accent) transition-all group-hover:-translate-y-1 group-hover:translate-x-1 duration-300 shrink-0"
              />
            </div>
          </div>

          <p className="text-gray-600 dark:text-gray-400 text-sm leading-7">
            {description}
          </p>
        </div>
      </Link>
    </article>
  );
}
