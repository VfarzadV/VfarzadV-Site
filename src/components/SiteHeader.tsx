"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Code2, Menu, X } from "lucide-react";
import { localizedPath, type Locale } from "@/lib/i18n";

const pageLinks = {
  fa: [
    { label: "خانه", path: "/" },
    { label: "درباره من", path: "/about" },
    { label: "مهارت‌ها", path: "/skills" },
    { label: "پروژه‌ها", path: "/projects" },
    { label: "همکاری", path: "/collaboration" },
  ],
  en: [
    { label: "Home", path: "/" },
    { label: "About", path: "/about" },
    { label: "Skills", path: "/skills" },
    { label: "Projects", path: "/projects" },
    { label: "Work Together", path: "/collaboration" },
  ],
};

export default function SiteHeader({ locale = "fa" }: { locale?: Locale }) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const links = pageLinks[locale];
  const languageHref = localizedPath(locale === "fa" ? "en" : "fa", pathname);
  const currentPath = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-5 sm:px-6">
      <nav
        aria-label={locale === "fa" ? "صفحه‌های سایت" : "Site pages"}
        dir={locale === "fa" ? "rtl" : "ltr"}
        className="mx-auto flex max-w-6xl items-center justify-between rounded-2xl border border-gray-200/80 bg-white/80 px-3 py-2.5 shadow-lg backdrop-blur-xl transition-colors dark:border-white/10 dark:bg-neutral-950/80 sm:rounded-full sm:px-5"
      >
        <Link
          href={localizedPath(locale, "/")}
          aria-label={
            locale === "fa" ? "VfarzadV، صفحه اصلی" : "VfarzadV home"
          }
          className="flex items-center gap-2 font-black text-gray-900 dark:text-white"
          onClick={() => setIsOpen(false)}
        >
          <span className="rounded-xl border border-blue-500/20 bg-blue-500/10 p-2 text-blue-600 dark:text-blue-400">
            <Code2 className="h-5 w-5" />
          </span>
          <span className="bg-linear-to-r from-gray-900 to-gray-500 bg-clip-text tracking-tight text-transparent dark:from-white dark:to-gray-400">
            VfarzadV
          </span>
        </Link>

        <div className="hidden items-center gap-1 text-sm font-medium text-gray-600 dark:text-gray-300 md:flex">
          {links.map((item) => {
            const href = localizedPath(locale, item.path);
            const isActive =
              currentPath === (href === "/" ? "/" : href.replace(/\/+$/, ""));

            return (
              <Link
                key={href}
                href={href}
                aria-current={isActive ? "page" : undefined}
                className={`rounded-full px-4 py-2 transition-colors ${
                  isActive
                    ? "bg-blue-600/10 text-blue-700 dark:text-blue-300"
                    : "hover:bg-gray-100 hover:text-gray-950 dark:hover:bg-white/10 dark:hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        <Link
          href={languageHref}
          hrefLang={locale === "fa" ? "en" : "fa"}
          lang={locale === "fa" ? "en" : "fa"}
          aria-label={locale === "fa" ? "Switch to English" : "تغییر زبان به فارسی"}
          onClick={() => setIsOpen(false)}
          className="rounded-full border border-gray-200 px-3 py-2 text-xs font-bold tracking-wide text-gray-700 transition hover:bg-gray-100 dark:border-white/10 dark:text-gray-200 dark:hover:bg-white/10"
        >
          {locale === "fa" ? "EN" : "فا"}
        </Link>

        <button
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          aria-label={
            isOpen
              ? locale === "fa"
                ? "بستن منوی صفحه‌ها"
                : "Close page menu"
              : locale === "fa"
                ? "باز کردن منوی صفحه‌ها"
                : "Open page menu"
          }
          aria-expanded={isOpen}
          aria-controls="page-navigation-mobile"
          className="rounded-full border border-gray-200 bg-gray-50 p-2 text-gray-700 transition-colors hover:bg-gray-100 dark:border-white/10 dark:bg-white/5 dark:text-gray-200 dark:hover:bg-white/10 md:hidden"
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="page-navigation-mobile"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="mx-auto mt-2 flex max-w-6xl flex-col gap-1 rounded-2xl border border-gray-200 bg-white/95 p-3 shadow-xl backdrop-blur-xl dark:border-white/10 dark:bg-neutral-950/95 md:hidden"
          >
            {links.map((item) => {
              const href = localizedPath(locale, item.path);
              const isActive =
                currentPath === (href === "/" ? "/" : href.replace(/\/+$/, ""));

              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setIsOpen(false)}
                  className={`rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-blue-600/10 text-blue-700 dark:text-blue-300"
                      : "text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-white/10"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href={languageHref}
              hrefLang={locale === "fa" ? "en" : "fa"}
              lang={locale === "fa" ? "en" : "fa"}
              onClick={() => setIsOpen(false)}
              className="rounded-xl px-4 py-3 text-sm font-bold text-blue-700 transition-colors hover:bg-blue-500/10 dark:text-blue-300"
            >
              {locale === "fa" ? "English" : "فارسی"}
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
