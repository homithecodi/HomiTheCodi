"use client";

import { useTranslations } from "next-intl";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

export default function ThemeToggle() {
  const t = useTranslations("LightDark");

  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="flex items-center gap-2 bg-gray-200 dark:bg-gray-800 border-4 border-transparent hover:border-(--accent) px-4 py-2 rounded-lg text-gray-900 dark:text-white cursor-pointer transition duration-300 ease"
    >
      {theme === "dark" ? (
        <>
          <Sun size={20} /> {t("light")}
        </>
      ) : (
        <>
          <Moon size={20} /> {t("dark")}
        </>
      )}
    </button>
  );
}
