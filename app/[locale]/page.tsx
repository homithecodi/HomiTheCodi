import { getTranslations } from "next-intl/server";
import { Metadata } from "next";
import { Link } from "@/i18n/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Gamepad2,
  Network,
  Brain,
} from "lucide-react";
import ProjectCard from "@/components/projects/ProjectCard";
import AbstractVisual from "@/components/AbstractVisual";
import Interest from "@/components/Interest";

export const metadata: Metadata = {
  title: {
    absolute: "HomiTheCodi",
  },
};

export default async function HomePage() {
  const t = await getTranslations("HomePage");

  const interests = [
    {
      icon: Code2,
      title: t("expertise.software"),
    },
    {
      icon: Gamepad2,
      title: t("expertise.games"),
    },
    {
      icon: Brain,
      title: t("expertise.ai"),
    },
    {
      icon: Network,
      title: t("expertise.networks"),
    },
  ];

  return (
    <main>
      {/* HERO */}
      <section className="mx-auto px-6 py-20 max-w-6xl">
        <div className="items-center gap-12 grid md:grid-cols-2">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 border border-(--foreground)/10 rounded-full text-(--foreground)/60 text-sm">
              <span className="bg-(--accent) rounded-full w-2 h-2" />
              {t("hero.badge")}
            </div>

            <h1 className="mt-8 font-bold text-5xl md:text-7xl leading-[1.1] tracking-tight">
              {t("hero.greeting")}
              <br />
              <span className="text-(--accent)">HomiTheCodi</span>.
            </h1>

            <h2 className="mt-7 font-semibold text-xl md:text-2xl">
              {t("hero.title")}
            </h2>

            <p className="mt-5 max-w-lg text-(--foreground)/60 text-base md:text-lg leading-relaxed">
              {t("hero.description")}
            </p>

            <div className="flex flex-wrap gap-4 mt-9">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 bg-(--accent) hover:opacity-90 px-6 py-3 rounded-xl font-medium text-white transition"
              >
                {t("hero.projectsButton")}
                <ArrowUpRight size={18} />
              </Link>

              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-6 py-3 border border-(--foreground)/15 hover:border-(--accent) rounded-xl transition"
              >
                {t("hero.aboutButton")}
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>

          {/* Abstract visual */}
          <AbstractVisual />
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section className="border-(--foreground)/10 border-t">
        <div className="mx-auto px-6 py-24 max-w-6xl">
          <div className="flex flex-wrap justify-between items-end gap-6">
            <div>
              <p className="font-semibold text-(--accent) text-sm uppercase tracking-widest">
                01 — {t("projects.eyebrow")}
              </p>

              <h2 className="mt-4 font-bold text-3xl md:text-4xl">
                {t("projects.title")}
              </h2>

              <p className="mt-4 max-w-xl text-(--foreground)/60">
                {t("projects.description")}
              </p>
            </div>

            <Link
              href="/projects"
              className="inline-flex items-center gap-2 hover:gap-4 font-medium text-(--accent) text-sm transition-all"
            >
              {t("projects.viewAll")}
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="gap-6 grid md:grid-cols-2 mt-12">
            {/* <ProjectCard
              category={t("projects.project1.category")}
              name={t("projects.project1.title")}
              year={t("projects.project1.year")}
              description={t("projects.project1.description")}
              gradient="linear-gradient(135deg, #3979e8, #16a9c5)"
              newtab={false}
              linkToOpen="/projects"
            /> */}
            {/* <ProjectCard
              category={t("projects.project1.category")}
              name={t("projects.project1.title")}
              year={t("projects.project1.year")}
              description={t("projects.project1.description")}
              imageSrc={"/images/projects/project_music_cherry.png"}
              imageAlt="Music Cherry cover image"
              newtab={true}
              linkToOpen="https://homithecodi.github.io/music_cherry/"
            />
            <ProjectCard
              category={t("projects.project2.category")}
              name={t("projects.project2.title")}
              year={t("projects.project2.year")}
              description={t("projects.project2.description")}
              imageSrc={"/images/projects/project_2048.png"}
              imageAlt="Next2048 cover image"
              newtab={true}
              linkToOpen="https://homithecodi.github.io/next2048/"
            /> */}
          </div>
        </div>
      </section>

      {/* ABOUT PREVIEW */}
      <section className="border-(--foreground)/10 border-t">
        <div className="mx-auto px-6 py-24 max-w-6xl">
          <div className="items-center gap-12 grid md:grid-cols-2">
            <div>
              <p className="font-semibold text-(--accent) text-sm uppercase tracking-widest">
                02 — {t("about.eyebrow")}
              </p>

              <h2 className="mt-5 font-bold text-3xl md:text-4xl">
                {t("about.title")}
              </h2>

              <p className="mt-6 text-(--foreground)/60 leading-relaxed">
                {t("about.description")}
              </p>

              <Link
                href="/about"
                className="inline-flex items-center gap-2 hover:gap-4 mt-8 font-medium text-(--accent) transition-all"
              >
                {t("about.button")}
                <ArrowRight size={18} />
              </Link>
            </div>

            <div className="p-8 md:p-10 border border-(--foreground)/10 rounded-2xl">
              <div className="flex items-center gap-3 mb-8">
                <div className="flex justify-center items-center bg-(--accent)/10 rounded-xl w-12 h-12">
                  <Network className="text-(--accent)" size={24} />
                </div>

                <div>
                  <h3 className="font-semibold">{t("about.educationTitle")}</h3>

                  <p className="text-(--foreground)/50 text-sm">
                    {t("about.educationField")}
                  </p>
                </div>
              </div>

              <div className="pl-5 border-(--accent)/40 border-l-2">
                <p className="font-semibold">{t("about.degree")}</p>

                <p className="mt-2 text-(--foreground)/50 text-sm">
                  {t("about.status")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERTISE */}
      <section className="border-(--foreground)/10 border-t">
        <div className="mx-auto px-6 py-24 max-w-6xl">
          <p className="font-semibold text-(--accent) text-sm uppercase tracking-widest">
            03 — {t("expertise.eyebrow")}
          </p>

          <h2 className="mt-4 font-bold text-3xl md:text-4xl">
            {t("expertise.title")}
          </h2>

          <div className="gap-4 grid grid-cols-2 lg:grid-cols-4 mt-12">
            {interests.map((item, index) => {
              return (
                <div key={index}>
                  <Interest icon={item.icon} title={item.title} />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="border-(--foreground)/10 border-t">
        <div className="mx-auto px-6 py-24 max-w-6xl">
          <div className="relative bg-(--accent) px-8 md:px-16 py-16 rounded-3xl overflow-hidden text-white">
            <div className="-top-40 -right-20 absolute border border-white/20 rounded-full w-72 h-72" />
            <div className="-bottom-32 -left-10 absolute border border-white/20 rounded-full w-56 h-56" />

            <div className="relative max-w-2xl">
              <p className="font-semibold text-white/70 text-sm uppercase tracking-widest">
                {t("contact.eyebrow")}
              </p>

              <h2 className="mt-5 font-bold text-3xl md:text-5xl">
                {t("contact.title")}
              </h2>

              <p className="mt-5 text-white/75 leading-relaxed">
                {t("contact.description")}
              </p>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-white hover:bg-white/90 mt-9 px-6 py-3 rounded-xl font-semibold text-black transition"
              >
                {t("contact.button")}
                <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
