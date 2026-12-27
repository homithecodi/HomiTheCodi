"use client";

import { useState } from "react";
import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";

const languages = [
  { code: "en", name: "English", nativeName: "English", flag: "🇬🇧" },
  { code: "fa", name: "Persian", nativeName: "فارسی", flag: "🇮🇷" },
  { code: "ar", name: "Arabic", nativeName: "العربية", flag: "🇸🇦" },
] as const;

export default function LanguageSwitcher() {
  const [isOpen, setIsOpen] = useState(false);

  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const currentLanguage = languages.find(
    (language) => language.code === locale,
  );

  function changeLanguage(nextLocale: (typeof languages)[number]["code"]) {
    router.replace(pathname, { locale: nextLocale });
    setIsOpen(false);
  }

  return (
    <div className="relative">
      {/* Current language button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-label="Change language"
        className="flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-sm transition hover:border-(--accent) dark:border-gray-700"
      >
        <span>{currentLanguage?.flag}</span>
        <span>{currentLanguage?.code.toUpperCase()}</span>
        <span className="text-xs">▾</span>
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div className="absolute right-0 z-50 mt-2 w-44 overflow-hidden rounded-xl border border-gray-200 bg-white p-1 shadow-lg dark:border-gray-700 dark:bg-gray-900">
          {languages.map((language) => (
            <button
              key={language.code}
              type="button"
              onClick={() => changeLanguage(language.code)}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm transition hover:bg-gray-100 dark:hover:bg-gray-800 ${
                locale === language.code
                  ? "text-(--accent)"
                  : "text-gray-700 dark:text-gray-200"
              }`}
            >
              <span>{language.flag}</span>
              <span className="flex-1 text-left">{language.nativeName}</span>
              {locale === language.code && <span>✓</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
