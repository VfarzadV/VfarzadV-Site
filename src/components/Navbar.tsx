"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Code2,
  FolderKanban,
  House,
  Mail,
  Menu,
  Wrench,
  X,
} from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { localizedPath, type Locale } from "@/lib/i18n";

const sectionLinks = {
  fa: [
    { label: "معرفی", id: "about", icon: <House className="h-5 w-5" /> },
    { label: "مهارت‌ها", id: "skills", icon: <Wrench className="h-5 w-5" /> },
    {
      label: "پروژه‌ها",
      id: "projects",
      icon: <FolderKanban className="h-5 w-5" />,
    },
    { label: "ارتباط", id: "contact", icon: <Mail className="h-5 w-5" /> },
  ],
  en: [
    { label: "Intro", id: "about", icon: <House className="h-5 w-5" /> },
    { label: "Skills", id: "skills", icon: <Wrench className="h-5 w-5" /> },
    {
      label: "Projects",
      id: "projects",
      icon: <FolderKanban className="h-5 w-5" />,
    },
    { label: "Contact", id: "contact", icon: <Mail className="h-5 w-5" /> },
  ],
};

const githubUrl = "https://github.com/VfarzadV";
const emailUrl = "mailto:farzadvatandoust.ps@gmail.com";

function GithubIcon() {
  return (
    <svg
      className="h-5 w-5 fill-current"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

export default function Navbar({ locale = "fa" }: { locale?: Locale }) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const homePath = localizedPath(locale, "/");
  const links = sectionLinks[locale];
  const currentPath = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
  const sectionHref = (id: string) =>
    currentPath === homePath ? `#${id}` : `${homePath}#${id}`;
  const labels =
    locale === "fa"
      ? {
          sections: "بخش‌های سایت",
          home: "صفحه اصلی",
          github: "گیت‌هاب",
          email: "ایمیل",
          open: "باز کردن منوی کناری",
          close: "بستن منوی کناری",
        }
      : {
          sections: "Site sections",
          home: "Home",
          github: "GitHub",
          email: "Email",
          open: "Open section menu",
          close: "Close section menu",
        };

  return (
    <>
      <aside className="fixed left-4 top-1/2 z-40 hidden max-h-[calc(100dvh-2rem)] -translate-y-1/2 overflow-y-auto rounded-3xl border border-gray-200/80 bg-white/85 p-2.5 shadow-xl backdrop-blur-xl transition-colors dark:border-white/10 dark:bg-neutral-950/85 lg:block">
        <nav
          aria-label={labels.sections}
          className="flex flex-col items-center gap-2"
        >
          <Link
            href={homePath}
            aria-label={labels.home}
            title={labels.home}
            className="rounded-xl p-2.5 text-blue-700 transition-colors hover:bg-blue-500/10 dark:text-blue-300 dark:hover:bg-blue-500/15"
          >
            <Code2 className="h-5 w-5" />
          </Link>
          <span className="my-1 h-px w-7 bg-gray-200 dark:bg-white/10" />
          {links.map((item) => (
            <a
              key={item.id}
              href={sectionHref(item.id)}
              aria-label={item.label}
              title={item.label}
              className="rounded-xl p-2.5 text-gray-600 transition-colors hover:bg-gray-100 hover:text-blue-700 dark:text-gray-300 dark:hover:bg-white/10 dark:hover:text-blue-300"
            >
              {item.icon}
            </a>
          ))}
          <span className="my-1 h-px w-7 bg-gray-200 dark:bg-white/10" />
          <a
            href={githubUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`${labels.github} VfarzadV`}
            title={labels.github}
            className="rounded-xl p-2.5 text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-950 dark:text-gray-300 dark:hover:bg-white/10 dark:hover:text-white"
          >
            <GithubIcon />
          </a>
          <a
            href={emailUrl}
            aria-label={locale === "fa" ? "ارسال ایمیل" : "Send email"}
            title={labels.email}
            className="rounded-xl p-2.5 text-gray-600 transition-colors hover:bg-gray-100 hover:text-blue-700 dark:text-gray-300 dark:hover:bg-white/10 dark:hover:text-blue-300"
          >
            <Mail className="h-5 w-5" />
          </a>
          <span className="my-1 h-px w-7 bg-gray-200 dark:bg-white/10" />
          <ThemeToggle locale={locale} />
        </nav>
      </aside>

      <aside className="fixed left-3 top-1/2 z-50 -translate-y-1/2 lg:hidden">
        <button
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          aria-label={isOpen ? labels.close : labels.open}
          aria-expanded={isOpen}
          aria-controls="section-navigation-mobile"
          className="flex h-11 w-11 items-center justify-center rounded-2xl border border-gray-200/80 bg-white/90 text-gray-700 shadow-lg backdrop-blur-xl transition-colors hover:bg-gray-100 dark:border-white/10 dark:bg-neutral-950/90 dark:text-gray-200 dark:hover:bg-white/10"
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

        <AnimatePresence>
          {isOpen && (
            <>
              <motion.button
                type="button"
                aria-label={labels.close}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsOpen(false)}
                className="fixed inset-0 -z-10 cursor-default bg-black/10 backdrop-blur-[1px]"
              />
              <motion.nav
                id="section-navigation-mobile"
                aria-label={labels.sections}
                dir={locale === "fa" ? "rtl" : "ltr"}
                initial={{ opacity: 0, x: -8, scale: 0.96 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -8, scale: 0.96 }}
                transition={{ duration: 0.18 }}
                className="absolute left-full top-1/2 ml-3 max-h-[75vh] w-52 -translate-y-1/2 overflow-y-auto overscroll-contain rounded-2xl border border-gray-200/80 bg-white/95 p-2 shadow-2xl backdrop-blur-xl dark:border-white/10 dark:bg-neutral-950/95"
              >
                <Link
                  href={homePath}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-3 rounded-xl px-3 py-3 font-semibold text-blue-700 hover:bg-blue-500/10 dark:text-blue-300"
                >
                  <Code2 className="h-5 w-5 shrink-0" />
                  <span>{labels.home}</span>
                </Link>
                <div className="my-1 h-px bg-gray-200 dark:bg-white/10" />
                {links.map((item) => (
                  <a
                    key={item.id}
                    href={sectionHref(item.id)}
                    onClick={() => setIsOpen(false)}
                    className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-gray-700 transition-colors hover:bg-gray-100 hover:text-blue-700 dark:text-gray-200 dark:hover:bg-white/10 dark:hover:text-blue-300"
                  >
                    <span className="shrink-0">{item.icon}</span>
                    <span>{item.label}</span>
                  </a>
                ))}
                <div className="my-1 h-px bg-gray-200 dark:bg-white/10" />
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-gray-700 transition-colors hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-white/10"
                >
                  <GithubIcon />
                  <span>{labels.github}</span>
                </a>
                <a
                  href={emailUrl}
                  className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-gray-700 transition-colors hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-white/10"
                >
                  <Mail className="h-5 w-5 shrink-0" />
                  <span>{labels.email}</span>
                </a>
                <div className="my-1 h-px bg-gray-200 dark:bg-white/10" />
                <div className="flex items-center justify-between rounded-xl px-3 py-2 text-sm text-gray-700 dark:text-gray-200">
                  <span>{locale === "fa" ? "پوسته" : "Theme"}</span>
                  <ThemeToggle locale={locale} />
                </div>
              </motion.nav>
            </>
          )}
        </AnimatePresence>
      </aside>
    </>
  );
}
