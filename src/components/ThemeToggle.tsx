"use client";

import { Sun, Moon } from "lucide-react";
import { useThemeStore } from "@/store/useThemeStore";
import type { Locale } from "@/lib/i18n";

export default function ThemeToggle({ locale = "fa" }: { locale?: Locale }) {
  const { theme, toggleTheme } = useThemeStore();
  const labels =
    locale === "fa"
      ? { light: "فعال کردن پوسته روشن", dark: "فعال کردن پوسته تاریک" }
      : { light: "Switch to light theme", dark: "Switch to dark theme" };

  return (
    <button
      onClick={toggleTheme}
      className="p-2 sm:p-2.5 rounded-2xl bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 hover:bg-gray-200 dark:hover:bg-white/10 text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-all duration-300 shadow-sm cursor-pointer flex items-center justify-center"
      aria-label={
        theme === "dark" ? labels.light : labels.dark
      }
      aria-pressed={theme === "dark"}
    >
      {theme === "dark" ? (
        <Sun className="w-5 h-5 text-amber-400 transition-transform duration-300 rotate-0 hover:rotate-45" />
      ) : (
        <Moon className="w-5 h-5 text-blue-400 transition-transform duration-300 -rotate-0 hover:-rotate-12" />
      )}
    </button>
  );
}
