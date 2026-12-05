import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Braces,
  CheckCircle2,
  Code2,
  LayoutPanelTop,
  Rocket,
} from "lucide-react";

export const metadata: Metadata = {
  title: "درباره من",
  description:
    "با فرزاد وطن‌دوست، توسعه‌دهنده فرانت‌اند و مسیر کاری او بیشتر آشنا شوید.",
  alternates: {
    canonical: "/about/",
    languages: { fa: "/about/", en: "/en/about/" },
  },
};

const highlights = [
  { label: "تمرکز", value: "تجربه کاربری و رابط‌های سریع" },
  { label: "فناوری‌های اصلی", value: "React، Next.js و TypeScript" },
  { label: "رویکرد", value: "کد خوانا، طراحی واکنش‌گرا و توجه به جزئیات" },
];

const principles = [
  {
    title: "اول، فهمیدن مسئله",
    description:
      "پیش از انتخاب راهکار، سعی می‌کنم هدف محصول و نیاز مخاطب را درست بشناسم.",
    icon: <LayoutPanelTop className="h-5 w-5" />,
  },
  {
    title: "ساختن برای استفاده‌ی واقعی",
    description:
      "طراحی واکنش‌گرا، دسترس‌پذیری و سرعت را بخشی از کیفیت محصول می‌دانم.",
    icon: <Rocket className="h-5 w-5" />,
  },
  {
    title: "کد ساده و قابل نگهداری",
    description:
      "به ساختار واضح و کامپوننت‌هایی اهمیت می‌دهم که توسعه‌ی بعدی را دشوار نکنند.",
    icon: <Braces className="h-5 w-5" />,
  },
];

export default function AboutPage({ locale = "fa" }: { locale?: import("@/lib/i18n").Locale }) {
  const isEnglish = locale === "en";

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="min-h-screen px-5 pb-20 pt-32 text-gray-900 dark:text-white sm:px-8"
      lang={isEnglish ? "en" : "fa"}
      dir={isEnglish ? "ltr" : "rtl"}
    >
      <section className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="order-2 space-y-6 lg:order-1">
          <p className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm font-medium text-blue-700 dark:text-blue-300">
            <Code2 className="h-4 w-4" />
            {isEnglish ? "A closer introduction" : "آشنایی بیشتر"}
          </p>
          <h1 className="text-4xl font-black leading-tight sm:text-5xl">
            {isEnglish ? "About " : "درباره "}
            <span className="bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent dark:from-blue-400 dark:to-purple-400">
              {isEnglish ? "me" : "من"}
            </span>
          </h1>
          <p className="max-w-2xl text-lg leading-9 text-gray-600 dark:text-gray-300">
            {isEnglish
              ? "I’m Farzad Vatandoust, a front-end developer who enjoys building simple, fast, and polished digital experiences. I care about how a product feels to use, as well as how it looks and performs across devices."
              : <>من فرزاد وطن‌دوست، توسعه‌دهنده فرانت‌اند هستم. از ساخت تجربه‌های
            دیجیتال ساده، سریع و خوش‌ساخت لذت می‌برم. برایم مهم است که یک محصول
            علاوه بر ظاهر خوب، استفاده‌ی راحتی داشته باشد و در دستگاه‌های مختلف
            درست کار کند.</>}
          </p>
          <p className="max-w-2xl leading-8 text-gray-600 dark:text-gray-400">
            {isEnglish
              ? "My main focus is building web interfaces with React and Next.js. I use TypeScript to keep code structured, while paying attention to responsive design, visual details, accessibility, and performance."
              : <>تمرکز اصلی من روی توسعه‌ی رابط‌های کاربری وب با React و Next.js است.
            در پروژه‌ها از TypeScript برای نوشتن کد منظم‌تر استفاده می‌کنم و در
            کنار آن، به طراحی واکنش‌گرا، جزئیات بصری، دسترس‌پذیری و عملکرد صفحه
            توجه دارم.</>}
          </p>
          <p className="max-w-2xl leading-8 text-gray-600 dark:text-gray-400">
            {isEnglish
              ? "I usually start by clarifying the project’s needs and goals. Then I break the problem into smaller parts, build a suitable solution, and check how it works across screen sizes. This helps establish a reliable foundation before adding more detail."
              : <>روند کارم معمولاً با روشن‌کردن نیاز و هدف شروع می‌شود. بعد از آن،
            مسئله را به بخش‌های کوچک‌تر تقسیم می‌کنم، راهکار مناسب را می‌سازم و
            نتیجه را در اندازه‌های مختلف صفحه بررسی می‌کنم. این روش کمک می‌کند
            قبل از اضافه‌کردن جزئیات، پایه‌ی قابل اعتمادی برای محصول شکل بگیرد.</>}
          </p>
          <p className="max-w-2xl leading-8 text-gray-600 dark:text-gray-400">
            {isEnglish
              ? "The projects on this site show my hands-on practice with e-commerce, search experiences, and interactive websites. Visit the projects page to learn about the tools and features behind each one."
              : <>نمونه‌کارهای این سایت بخشی از تجربه‌ی عملی من در ساخت فروشگاه،
            تجربه‌های جستجو و وب‌سایت‌های تعاملی را نشان می‌دهند. در صفحه‌ی
            پروژه‌ها می‌توانی درباره‌ی ابزارها و قابلیت‌های هرکدام بیشتر
            بخوانی.</>}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href={isEnglish ? "/en/projects" : "/projects"}
              className="inline-flex items-center gap-2 rounded-xl bg-linear-to-r from-blue-600 to-indigo-600 px-5 py-3 font-medium text-white transition hover:brightness-110"
            >
              {isEnglish ? "View projects" : "دیدن پروژه‌ها"}
              <ArrowLeft className="h-4 w-4" />
            </Link>
            <Link
              href={isEnglish ? "/en/collaboration" : "/collaboration"}
              className="rounded-xl border border-gray-200 px-5 py-3 font-medium transition hover:bg-gray-100 dark:border-white/10 dark:hover:bg-white/5"
            >
              {isEnglish ? "How I work" : "روش همکاری"}
            </Link>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[2rem] border border-blue-500/20 bg-gray-100 shadow-2xl dark:bg-neutral-900">
            <Image
              src="/pic.jpg"
              alt={isEnglish ? "Farzad Vatandoust" : "فرزاد وطن‌دوست"}
              fill
              unoptimized
              sizes="(max-width: 1024px) 80vw, 380px"
              className="object-cover object-center"
              priority
            />
            <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/85 via-black/30 to-transparent p-7 pt-24 text-white">
              <p className="text-sm text-white/75">
                {isEnglish ? "Front-End Developer" : "توسعه‌دهنده فرانت‌اند"}
              </p>
              <p className="mt-1 text-2xl font-black">
                {isEnglish ? "Farzad Vatandoust" : "فرزاد وطن‌دوست"}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-20 grid max-w-6xl gap-4 sm:grid-cols-3">
        {highlights.map((item) => (
          <article
            key={item.label}
            className="rounded-2xl border border-gray-200 bg-white/70 p-6 shadow-sm dark:border-white/10 dark:bg-white/[0.03]"
          >
            <h2 className="mb-3 text-sm font-medium text-blue-700 dark:text-blue-300">
              {isEnglish
                ? item.label === "تمرکز"
                  ? "Focus"
                  : item.label === "فناوری‌های اصلی"
                    ? "Core technologies"
                    : "Approach"
                : item.label}
            </h2>
            <p className="font-bold leading-7 text-gray-900 dark:text-white">
              {isEnglish
                ? item.label === "تمرکز"
                  ? "User experience and fast interfaces"
                  : item.label === "فناوری‌های اصلی"
                    ? "React, Next.js, and TypeScript"
                    : "Readable code and responsive design"
                : item.value}
            </p>
          </article>
        ))}
      </section>

      <section
        aria-labelledby="about-principles-title"
        className="mx-auto mt-24 max-w-6xl"
      >
        <div className="mb-10 max-w-2xl">
          <p className="mb-3 text-sm font-semibold text-blue-700 dark:text-blue-300">
            {isEnglish ? "How I work" : "رویکرد کاری"}
          </p>
          <h2
            id="about-principles-title"
            className="text-3xl font-black text-gray-900 dark:text-white"
          >
            {isEnglish
              ? "What matters to me when building products"
              : "چیزهایی که در ساخت محصول برایم مهم‌اند"}
          </h2>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {principles.map((principle) => (
            <article
              key={principle.title}
              className="rounded-3xl border border-gray-200 bg-white/70 p-7 shadow-sm dark:border-white/10 dark:bg-white/[0.03]"
            >
              <div className="mb-5 inline-flex rounded-2xl bg-blue-500/10 p-3 text-blue-700 dark:text-blue-300">
                {principle.icon}
              </div>
              <h3 className="mb-3 text-xl font-bold text-gray-900 dark:text-white">
                {isEnglish
                  ? principle.title === "اول، فهمیدن مسئله"
                    ? "Understand the problem first"
                    : principle.title === "ساختن برای استفاده‌ی واقعی"
                      ? "Build for real-world use"
                      : "Keep code clear and maintainable"
                  : principle.title}
              </h3>
              <p className="leading-7 text-gray-600 dark:text-gray-400">
                {isEnglish
                  ? principle.title === "اول، فهمیدن مسئله"
                    ? "I start by understanding the product’s goal and the needs of its audience."
                    : principle.title === "ساختن برای استفاده‌ی واقعی"
                      ? "Responsive design, accessibility, and performance are part of product quality."
                      : "Clear structure and reusable components make future development easier."
                  : principle.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-20 max-w-6xl rounded-3xl border border-blue-500/20 bg-linear-to-r from-blue-500/10 to-purple-500/10 p-7 sm:p-10">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 dark:text-blue-300">
              <CheckCircle2 className="h-4 w-4" />
              {isEnglish ? "Next step" : "ادامه‌ی مسیر"}
            </div>
            <h2 className="text-2xl font-black text-gray-900 dark:text-white">
              {isEnglish ? "Want to see my work?" : "دوست داری نمونه‌کارها را ببینی؟"}
            </h2>
            <p className="mt-2 leading-7 text-gray-600 dark:text-gray-300">
              {isEnglish
                ? "Explore the project page for technical details and implemented features."
                : "در صفحه‌ی پروژه‌ها درباره‌ی جزئیات فنی هر نمونه بیشتر بخوان."}
            </p>
          </div>
          <Link
            href={isEnglish ? "/en/projects" : "/projects"}
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-medium text-white transition hover:bg-blue-500"
          >
            {isEnglish ? "View projects" : "دیدن پروژه‌ها"}
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
