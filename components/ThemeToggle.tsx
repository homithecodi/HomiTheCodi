"use client";

import { useTranslations } from "next-intl";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const t = useTranslations("LightDark");

  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="rounded-lg bg-gray-200 px-4 py-2 text-gray-900 dark:bg-gray-800 dark:text-white cursor-pointer"
    >
      {theme === "dark" ? "☀️" + t("light") : "🌙" + t("dark")}
    </button>
  );
}
