import { getTranslations } from "next-intl/server";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Skills",
};

export default async function Projects() {
  const t = await getTranslations("Skills");

  return (
    <main className="bg-white dark:bg-gray-950 min-h-screen text-gray-900 dark:text-white">
      <h1 className="font-bold text-3xl" style={{ color: "var(--accent)" }}>
        {t("title")}
      </h1>
      <p>{t("description")}</p>
    </main>
  );
}
