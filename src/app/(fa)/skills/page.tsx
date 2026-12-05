import type { Metadata } from "next";
import { Braces, Gauge, LayoutPanelTop } from "lucide-react";
import Skills from "@/components/Skills";

export const metadata: Metadata = {
  title: "مهارت‌ها",
  description:
    "مهارت‌ها و ابزارهای فرزاد وطن‌دوست در توسعه‌ی رابط‌های کاربری وب.",
  alternates: {
    canonical: "/skills/",
    languages: { fa: "/skills/", en: "/en/skills/" },
  },
};

const applications = [
  {
    title: "رابط کاربری",
    description:
      "ساخت رابط‌های واکنش‌گرا با React، Next.js، TypeScript و ابزارهای استایل‌دهی.",
    icon: <LayoutPanelTop className="h-6 w-6" />,
  },
  {
    title: "ساختار و نگهداری",
    description:
      "تقسیم رابط به کامپوننت‌های قابل استفاده‌ی مجدد و مدیریت وضعیت متناسب با نیاز پروژه.",
    icon: <Braces className="h-6 w-6" />,
  },
  {
    title: "کیفیت تجربه",
    description:
      "توجه به سرعت، سازگاری با نمایشگرهای مختلف، دسترس‌پذیری و اصول پایه‌ی سئو.",
    icon: <Gauge className="h-6 w-6" />,
  },
];

export default function SkillsPage({ locale = "fa" }: { locale?: import("@/lib/i18n").Locale }) {
  const isEnglish = locale === "en";

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="min-h-screen pt-20 text-gray-900 dark:text-white"
      lang={isEnglish ? "en" : "fa"}
      dir={isEnglish ? "ltr" : "rtl"}
    >
      <header className="px-6 pb-3 pt-12 text-center sm:pt-16">
        <p className="mb-4 text-sm font-semibold text-blue-700 dark:text-blue-300">
          {isEnglish ? "Tools I work with" : "ابزارهایی که با آن‌ها کار می‌کنم"}
        </p>
        <h1 className="text-4xl font-black sm:text-5xl">
          {isEnglish ? "Skills & expertise" : "مهارت‌ها و تخصص‌ها"}
        </h1>
        <p className="mx-auto mt-5 max-w-2xl leading-8 text-gray-600 dark:text-gray-400">
          {isEnglish
            ? "Explore the tools I use to build interfaces and web projects, and how I apply them in practice."
            : "فهرست مهارت‌ها را در کنار نحوه‌ی استفاده از آن‌ها در ساخت رابط‌های کاربری و پروژه‌های وب ببین."}
        </p>
      </header>

      <Skills locale={locale} />

      <section
        aria-labelledby="skills-in-practice"
        className="px-6 pb-24"
        dir={isEnglish ? "ltr" : "rtl"}
      >
        <div className="container mx-auto max-w-6xl">
          <div className="mb-10 max-w-2xl">
            <h2 id="skills-in-practice" className="text-2xl font-black sm:text-3xl">
              {isEnglish ? "Skills in practice" : "مهارت‌ها در عمل"}
            </h2>
            <p className="mt-3 leading-7 text-gray-600 dark:text-gray-400">
              {isEnglish
                ? "Tools are most valuable when they help solve the project’s needs."
                : "ابزارها زمانی ارزشمندند که مسئله‌ی پروژه را بهتر حل کنند."}
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {applications.map((application) => (
              <article
                key={application.title}
                className="rounded-3xl border border-gray-200 bg-white/70 p-7 shadow-sm dark:border-white/10 dark:bg-white/[0.03]"
              >
                <div className="mb-5 inline-flex rounded-2xl bg-blue-500/10 p-3 text-blue-700 dark:text-blue-300">
                  {application.icon}
                </div>
                <h3 className="mb-3 text-xl font-bold">
                  {isEnglish
                    ? application.title === "رابط کاربری"
                      ? "User interfaces"
                      : application.title === "ساختار و نگهداری"
                        ? "Structure & maintenance"
                        : "Experience quality"
                    : application.title}
                </h3>
                <p className="leading-7 text-gray-600 dark:text-gray-400">
                  {isEnglish
                    ? application.title === "رابط کاربری"
                      ? "Building responsive interfaces with React, Next.js, TypeScript, and styling tools."
                      : application.title === "ساختار و نگهداری"
                        ? "Organizing interfaces into reusable components and choosing state management to fit each project."
                        : "Considering performance, screen-size compatibility, accessibility, and foundational SEO."
                    : application.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
