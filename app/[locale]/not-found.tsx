import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export default function NotFound() {
  const t = useTranslations("NotFoundPage");

  return (
    <main className="flex flex-col justify-center items-center px-6 min-h-screen text-center">
      <h1 className="text-8xl font-bold text-(--accent)">404</h1>

      <h2 className="mt-6 font-semibold text-2xl">{t("title")}</h2>

      <p className="mt-3 text-gray-500">{t("description")}</p>

      <Link
        href="/"
        className="mt-8 px-6 py-3 rounded-xl bg-(--accent) text-white hover:opacity-90 transition"
      >
        {t("button")}
      </Link>
    </main>
  );
}
