import type { Metadata } from "next";
import Projects from "@/components/Projects";

export const metadata: Metadata = {
  title: "پروژه‌ها",
  description:
    "نمونه‌کارها و پروژه‌های توسعه وب فرزاد وطن‌دوست با React و Next.js.",
  alternates: {
    canonical: "/projects/",
    languages: { fa: "/projects/", en: "/en/projects/" },
  },
};

export default function ProjectsPage({
  locale = "fa",
}: {
  locale?: import("@/lib/i18n").Locale;
}) {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="min-h-screen pt-20 text-gray-900 dark:text-white"
    >
      <Projects locale={locale} />
    </main>
  );
}
