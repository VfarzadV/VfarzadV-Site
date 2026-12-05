import { ArrowLeft, Code2, Lightbulb, Rocket } from "lucide-react";
import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import ScrollReveal from "./ScrollReveal";

const milestones = {
  fa: [
  {
    title: "یادگیری و ساخت پایه‌ها",
    description:
      "کار با HTML، CSS و JavaScript و ساخت رابط‌هایی که در موبایل و دسکتاپ درست نمایش داده می‌شوند.",
    icon: <Code2 className="h-5 w-5" />,
  },
  {
    title: "کار با ابزارهای مدرن",
    description:
      "استفاده از React، TypeScript و Next.js برای ساخت رابط‌های کامپوننت‌محور و وب‌سایت‌های سریع.",
    icon: <Lightbulb className="h-5 w-5" />,
  },
  {
    title: "تمرین در پروژه‌های عملی",
    description:
      "پیاده‌سازی قابلیت‌هایی مثل جستجو، مدیریت وضعیت، طراحی واکنش‌گرا و بهینه‌سازی تجربه‌ی کاربر.",
    icon: <Rocket className="h-5 w-5" />,
  },
  ],
  en: [
    {
      title: "Learning the foundations",
      description:
        "Working with HTML, CSS, and JavaScript to build interfaces that adapt to mobile and desktop screens.",
      icon: <Code2 className="h-5 w-5" />,
    },
    {
      title: "Using modern tools",
      description:
        "Building component-based interfaces and websites with React, TypeScript, and Next.js.",
      icon: <Lightbulb className="h-5 w-5" />,
    },
    {
      title: "Learning through projects",
      description:
        "Practicing search, state management, responsive layouts, and user-experience improvements.",
      icon: <Rocket className="h-5 w-5" />,
    },
  ],
};

export default function Experience({ locale = "fa" }: { locale?: Locale }) {
  const isEnglish = locale === "en";

  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-gray-50 px-6 py-24 transition-colors dark:bg-white/[0.02]"
      dir={isEnglish ? "ltr" : "rtl"}
    >
      <ScrollReveal className="container mx-auto max-w-6xl">
        <div className="mb-12 max-w-3xl">
          <p className="mb-4 text-sm font-semibold text-blue-700 dark:text-blue-300">
            {isEnglish ? "Learning & experience" : "مسیر یادگیری و تجربه"}
          </p>
          <h2 className="text-3xl font-black text-gray-900 dark:text-white sm:text-4xl">
            {isEnglish ? "Experience built by " : "تجربه‌ای که با "}
            <span className="bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent dark:from-blue-400 dark:to-purple-400">
              {isEnglish ? "building" : "ساختن به دست می‌آید"}
            </span>
          </h2>
          <p className="mt-5 leading-8 text-gray-600 dark:text-gray-400">
            {isEnglish
              ? "My learning journey is reflected in the skills I’ve developed and the features I’ve built in practical projects."
              : "مسیر یادگیری و تجربه‌ی من را می‌توان از مهارت‌هایی که آموخته‌ام و قابلیت‌هایی که در پروژه‌ها پیاده کرده‌ام دنبال کرد."}
          </p>
        </div>

        <ol className="grid gap-5 md:grid-cols-3">
          {milestones[locale].map((milestone, index) => (
            <li
              key={milestone.title}
              className="relative rounded-3xl border border-gray-200 bg-white p-7 shadow-sm dark:border-white/10 dark:bg-[#09090b]"
            >
              <div className="mb-6 flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-700 dark:text-blue-300">
                  {milestone.icon}
                </span>
                <span className="font-outfit text-sm font-semibold text-gray-400">
                  0{index + 1}
                </span>
              </div>
              <h3 className="mb-3 text-xl font-bold text-gray-900 dark:text-white">
                {milestone.title}
              </h3>
              <p className="leading-7 text-gray-600 dark:text-gray-400">
                {milestone.description}
              </p>
            </li>
          ))}
        </ol>

        <Link
          href={isEnglish ? "/en/projects" : "/projects"}
          className="mt-8 inline-flex items-center gap-2 font-medium text-blue-700 transition hover:text-blue-900 dark:text-blue-300 dark:hover:text-blue-200"
        >
          {isEnglish ? "Explore the projects" : "دیدن تجربه‌ها در پروژه‌ها"}
          <ArrowLeft className="h-4 w-4" />
        </Link>
      </ScrollReveal>
    </section>
  );
}
