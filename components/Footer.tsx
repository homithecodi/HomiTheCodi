import { getTranslations } from "next-intl/server";
import { ArrowUpRight } from "lucide-react";
import { BackToTop } from "./BackToTop";
import { Link } from "@/i18n/navigation";
import Logo from "./Logo";
import NavLink from "./NavLink";
import Clock from "./Clock";

export default async function Footer() {
  const t = await getTranslations("Footer");
  const year: string = "2026";

  const navigation = [
    { label: t("links.home"), href: "/" },
    { label: t("links.projects"), href: "/projects" },
    { label: t("links.skills"), href: "/skills" },
    { label: t("links.contact"), href: "/contact" },
    { label: t("links.resume"), href: "/resume" },
    { label: t("links.about"), href: "/about" },
  ];

  return (
    <footer className="border-t border-(--foreground)/10 mt-24">
      <div className="mx-auto px-6 pt-16 pb-8 max-w-6xl">
        {/* Main footer */}
        <div className="gap-12 grid grid-cols-1 md:grid-cols-3">
          {/* Brand */}
          <div className="flex flex-col justify-start items-start gap-4">
            {/* Logo Here */}
            <Logo />

            <p className="text-sm text-(--foreground)/60 max-w-xs">
              {t("description")}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="mb-5 font-semibold">{t("navigation")}</h3>

            <ul className="space-y-3">
              {navigation.map((item) => (
                <li key={item.href}>
                  <NavLink linkToOpen={item.href} label={item.label} />
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-5 font-semibold">{t("connect")}</h3>

            <p className="text-sm text-(--foreground)/60 leading-relaxed">
              {t("connectDescription")}
            </p>

            {/* Add your actual email when ready */}
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 mt-5 text-sm font-medium text-(--accent) hover:gap-3 transition-all"
            >
              {t("contactButton")}
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-(--foreground)/10 mt-14 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-(--foreground)/50">
            © {year} HomiTheCodi. {t("copyright")}
          </p>

          {/* Clock Here */}
          <Clock
            showSeconds={false}
            initialMode={"digital"}
            showSwitch={false}
            digitalFontSize={20}
            digitalShowDate={false}
          />

          <p className="text-xs text-(--foreground)/50">{t("madeWith")}</p>
        </div>
      </div>

      <BackToTop />
    </footer>
  );
}
