import { getTranslations } from "next-intl/server";
import ThemeToggle from "./ThemeToggle";
import PaletteSwitcher from "./PaletteSwitcher";
import LanguageSwitcher from "./LanguageSwitcher";
import Logo from "./Logo";
import NavLink from "./NavLink";

export default async function Navbar() {
  const t = await getTranslations("Navbar");

  const navigation = [
    // { label: t("home"), href: "/" },
    { label: t("projects"), href: "/projects" },
    { label: t("skills"), href: "/skills" },
    { label: t("resume"), href: "/resume" },
    { label: t("contact"), href: "/contact" },
    { label: t("about"), href: "/about" },
  ];

  return (
    <nav className="flex items-center justify-between bg-white px-8 py-4 text-gray-900 dark:bg-gray-950 dark:text-white border-b-4 border-b-(--accent)">
      <Logo />

      <div className="flex justify-center items-center gap-4">
        <ul className="flex justify-center items-center gap-4">
          {navigation.map((item) => {
            return (
              <li key={item.href}>
                <NavLink linkToOpen={item.href} label={item.label} />
              </li>
            );
          })}
        </ul>

        <LanguageSwitcher />
        <PaletteSwitcher />
        <ThemeToggle />
      </div>
    </nav>
  );
}
