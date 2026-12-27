import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: {
    absolute: "HomiTheCodi",
  },
};

export default async function Home() {
  const t = await getTranslations("HomePage");

  return (
    <main className="min-h-screen bg-white p-10 text-black dark:bg-gray-950 dark:text-white">
      <h1 className="mt-8 text-3xl font-bold">{t("title")}</h1>
      <p className="mt-4">{t("description")}</p>
      <button
        className="rounded-lg px-5 py-3 m-1 text-white"
        style={{ backgroundColor: "var(--accent)" }}
      >
        TEST
      </button>
    </main>
  );
}
