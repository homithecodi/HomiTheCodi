import { getTranslations } from "next-intl/server";

import { Metadata } from "next";
export const metadata: Metadata = {
  title: "Projects",
};

export default async function Projects() {
  const t = await getTranslations("Projects");

  return (
    <main className="min-h-screen text-gray-900 dark:text-white">
      <h1 className="font-bold text-3xl" style={{ color: "var(--accent)" }}>
        {t("title")}
      </h1>
      <p>{t("description")}</p>
    </main>
  );
}
