import { getTranslations } from "next-intl/server";
import { ArrowUpRight } from "lucide-react";
import { BackToTop } from "./BackToTop";
import { Link } from "@/i18n/navigation";
import Logo from "./Logo";

export default async function Footer() {
  const t = await getTranslations("Footer");
  const year = new Date().getFullYear();

  const navigation = [
    { label: t("links.home"), href: "/" },
    { label: t("links.projects"), href: "/projects" },
    { label: t("links.about"), href: "/about" },
    { label: t("links.resume"), href: "/resume" },
    { label: t("links.contact"), href: "/contact" },
  ];

  return (
    <footer className="border-t border-(--foreground)/10 mt-24">
      <div className="max-w-6xl mx-auto px-6 pt-16 pb-8">
        {/* Main footer */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <Logo />

            <p className="text-sm text-(--foreground)/60 leading-relaxed max-w-xs">
              {t("description")}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-semibold mb-5">{t("navigation")}</h3>

            <ul className="space-y-3">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-[var(--foreground)]/60 hover:text-[var(--accent)] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-5">{t("connect")}</h3>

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

          <p className="text-xs text-(--foreground)/50">{t("madeWith")}</p>
        </div>
      </div>

      <BackToTop />
    </footer>
  );
}
