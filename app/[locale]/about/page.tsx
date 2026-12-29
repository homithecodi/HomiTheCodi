import { getTranslations } from "next-intl/server";
import { Metadata } from "next";
import {
  Code2,
  Gamepad2,
  Brain,
  Network,
  GraduationCap,
  Lightbulb,
  ArrowDown,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About",
};

export default async function AboutPage() {
  const t = await getTranslations("AboutPage");

  const interests = [
    { icon: Code2, title: t("interests.software") },
    { icon: Gamepad2, title: t("interests.games") },
    { icon: Brain, title: t("interests.ai") },
    { icon: Network, title: t("interests.networks") },
  ];

  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="mx-auto px-6 pt-24 pb-20 max-w-6xl">
        <div className="items-center gap-12 grid md:grid-cols-2">
          <div>
            <p className="text-sm font-semibold tracking-widest text-(--accent) uppercase mb-5">
              {t("eyebrow")}
            </p>

            <h1 className="font-bold text-5xl md:text-7xl leading-tight tracking-tight">
              {t("hero.title")}
            </h1>

            <p className="mt-7 text-lg text-(--foreground)/65 leading-relaxed max-w-lg">
              {t("hero.description")}
            </p>

            <a
              href="#introduction"
              className="inline-flex items-center gap-2 mt-9 text-sm font-medium text-(--accent) hover:gap-4 transition-all"
            >
              {t("hero.link")}
              <ArrowDown size={16} />
            </a>
          </div>

          {/* Abstract visual */}
          <div className="relative flex justify-center items-center min-h-[320px] md:min-h-[420px]">
            <div className="absolute w-64 h-64 md:w-80 md:h-80 rounded-full bg-(--accent)/10 blur-3xl" />

            <div className="relative w-56 md:w-72 h-56 md:h-72 transition hover:-translate-y-4 duration-200">
              <div className="absolute inset-0 rounded-[35%] rotate-12 bg-linear-to-br from-(--accent) to-(--accent)/20 shadow-2xl" />

              <div className="absolute inset-8 bg-white/10 backdrop-blur-md border border-white/40 rounded-[30%] -rotate-12" />

              <div className="absolute inset-0 flex justify-center items-center">
                <Lightbulb size={88} strokeWidth={2} className="text-white" />
              </div>
            </div>

            <div className="absolute bottom-5 right-5 w-12 h-12 rounded-xl border border-(--accent)/30 rotate-12" />
            <div className="absolute top-8 left-8 w-5 h-5 rounded-full bg-(--accent)" />
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section id="introduction" className="border-t border-(--foreground)/10">
        <div className="mx-auto px-6 py-20 max-w-6xl">
          <p className="text-sm font-semibold tracking-widest text-(--accent) uppercase">
            01 — {t("introduction.eyebrow")}
          </p>

          <h2 className="mt-5 font-bold text-3xl md:text-4xl">
            {t("introduction.title")}
          </h2>

          <p className="mt-7 text-lg text-(--foreground)/65 leading-loose max-w-3xl">
            {t("introduction.description")}
          </p>
        </div>
      </section>

      {/* Education */}
      <section className="border-t border-(--foreground)/10">
        <div className="mx-auto px-6 py-20 max-w-6xl">
          <p className="text-sm font-semibold tracking-widest text-(--accent) uppercase">
            02 — {t("education.eyebrow")}
          </p>

          <h2 className="mt-5 font-bold text-3xl md:text-4xl">
            {t("education.title")}
          </h2>

          <div className="mt-10 max-w-2xl border-l-2 border-(--accent)/40 pl-7 space-y-3">
            <GraduationCap size={28} className="text-(--accent)" />

            <h3 className="font-semibold text-xl">{t("education.degree")}</h3>

            <p className="text-(--foreground)/65">{t("education.field")}</p>

            <p className="text-sm text-(--accent)">{t("education.status")}</p>
          </div>
        </div>
      </section>

      {/* Interests */}
      <section className="border-t border-(--foreground)/10">
        <div className="mx-auto px-6 py-20 max-w-6xl">
          <p className="text-sm font-semibold tracking-widest text-(--accent) uppercase">
            03 — {t("interests.eyebrow")}
          </p>

          <h2 className="mt-5 font-bold text-3xl md:text-4xl">
            {t("interests.title")}
          </h2>

          <div className="gap-4 grid sm:grid-cols-2 lg:grid-cols-4 mt-10">
            {interests.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="rounded-2xl border border-(--foreground)/10 p-6 hover:border-(--accent)/50 hover:-translate-y-1 transition-all duration-300"
                >
                  <Icon
                    size={30}
                    strokeWidth={1.5}
                    className="text-(--accent)"
                  />

                  <h3 className="mt-5 font-semibold">{item.title}</h3>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="border-t border-(--foreground)/10">
        <div className="mx-auto px-6 py-24 max-w-6xl text-center">
          <Lightbulb size={32} className="mx-auto text-(--accent)" />

          <h2 className="mt-7 font-bold text-3xl md:text-5xl">
            {t("philosophy.title")}
          </h2>

          <p className="mt-6 text-lg text-(--foreground)/60 max-w-2xl mx-auto leading-relaxed">
            {t("philosophy.description")}
          </p>
        </div>
      </section>
    </main>
  );
}
