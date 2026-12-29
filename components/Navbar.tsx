import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import ThemeToggle from "./ThemeToggle";
import PaletteSwitcher from "./PaletteSwitcher";
import LanguageSwitcher from "./LanguageSwitcher";
import Logo from "./Logo";

export default async function Navbar() {
  const t = await getTranslations("Navbar");

  return (
    <nav className="flex items-center justify-between bg-white px-8 py-4 text-gray-900 dark:bg-gray-950 dark:text-white border-b-4 border-b-(--accent)">
      <Logo />

      <div className="flex justify-center items-center gap-4">
        <div className="flex gap-6">
          <Link className="hover:text-(--accent)" href="/">
            {t("home")}
          </Link>
          <Link className="hover:text-(--accent)" href="/projects">
            {t("projects")}
          </Link>
          <Link className="hover:text-(--accent)" href="/skills">
            {t("skills")}
          </Link>
          <Link className="hover:text-(--accent)" href="/contact">
            {t("contact")}
          </Link>
          <Link className="hover:text-(--accent)" href="/about">
            {t("about")}
          </Link>
        </div>

        <LanguageSwitcher />
        <PaletteSwitcher />
        <ThemeToggle />
      </div>
    </nav>
  );
}
