import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Code2 } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import ScrollReveal from "./ScrollReveal";

export default function AboutSection({ locale = "fa" }: { locale?: Locale }) {
  const isEnglish = locale === "en";

  return (
    <section
      id="journey"
      className="relative overflow-hidden px-6 py-24 transition-colors duration-300"
      dir={isEnglish ? "ltr" : "rtl"}
    >
      <ScrollReveal className="container mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="relative mx-auto w-full max-w-sm">
          <div className="absolute -inset-4 rounded-[2.5rem] bg-linear-to-br from-blue-500/20 to-purple-500/20 blur-2xl" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-gray-200 shadow-2xl dark:border-white/10">
            <Image
              src="/pic.jpg"
              alt={isEnglish ? "Portrait of Farzad Vatandoust" : "پرتره فرزاد وطن‌دوست"}
              fill
              unoptimized
              sizes="(max-width: 1024px) 80vw, 360px"
              className="object-cover object-center grayscale transition duration-700 hover:grayscale-0"
            />
            <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/80 via-black/30 to-transparent p-6 pt-20 text-white">
              <p className="text-sm text-white/75">
                {isEnglish ? "Front-End Developer" : "توسعه‌دهنده فرانت‌اند"}
              </p>
              <p className="mt-1 text-2xl font-black">
                {isEnglish ? "Farzad Vatandoust" : "فرزاد وطن‌دوست"}
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <p className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm font-medium text-blue-700 dark:text-blue-300">
            <Code2 className="h-4 w-4" />
            {isEnglish ? "A little more about me" : "کمی بیشتر درباره من"}
          </p>
          <h2 className="text-3xl font-black leading-tight text-gray-900 dark:text-white sm:text-4xl">
            {isEnglish ? "From idea to a thoughtful " : "از ایده تا یک تجربه‌ی "}
            <span className="bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent dark:from-blue-400 dark:to-purple-400">
              {isEnglish ? "web experience" : "خوش‌ساخت وب"}
            </span>
          </h2>
          <p className="text-lg leading-9 text-gray-600 dark:text-gray-300">
            {isEnglish
              ? "I’m Farzad Vatandoust, a front-end developer. For me, a website is more than its visual design: the experience it offers, its loading speed, accessibility, and maintainable code matter just as much."
              : "من فرزاد وطن‌دوست هستم و در حوزه‌ی توسعه‌ی فرانت‌اند فعالیت می‌کنم. چیزی که برایم در ساخت یک وب‌سایت اهمیت دارد، فقط ظاهر آن نیست؛ تجربه‌ای که کاربر هنگام استفاده دارد، سرعت بارگذاری، دسترس‌پذیری و قابل نگهداری بودن کد هم به همان اندازه مهم‌اند."}
          </p>
          <p className="leading-8 text-gray-600 dark:text-gray-400">
            {isEnglish
              ? "When working on an idea, I first try to understand the problem and the people it serves. Then I use tools such as React, Next.js, and TypeScript to build interfaces that work across screen sizes and remain easy to extend. I also care about component structure, SEO, and keeping the design aligned with the project’s goals."
              : "هنگام کار روی یک ایده، ابتدا تلاش می‌کنم مسئله و نیاز مخاطب را بفهمم؛ بعد با ابزارهایی مثل React، Next.js و TypeScript سراغ ساخت رابطی می‌روم که در اندازه‌های مختلف صفحه درست کار کند و توسعه‌ی بعدی آن ساده باشد. در کنار پیاده‌سازی، به جزئیاتی مثل ساختار کامپوننت‌ها، سئو و هماهنگی طراحی با هدف پروژه هم توجه می‌کنم."}
          </p>
          <p className="leading-8 text-gray-600 dark:text-gray-400">
            {isEnglish
              ? "The projects on this site reflect my learning journey and hands-on practice. In each one, I’ve worked to solve a specific problem through thoughtful design, code, and attention to the user experience."
              : "پروژه‌های این سایت نمونه‌ای از مسیر یادگیری و تجربه‌ی عملی من هستند. در هرکدام سعی کرده‌ام مسئله‌ای مشخص را با ترکیبی از طراحی، کدنویسی و توجه به تجربه‌ی کاربر حل کنم."}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href={isEnglish ? "/en/about" : "/about"}
              className="inline-flex items-center gap-2 rounded-xl bg-linear-to-r from-blue-600 to-indigo-600 px-5 py-3 font-medium text-white transition hover:brightness-110"
            >
              {isEnglish ? "More about me" : "بیشتر درباره من"}
              <ArrowLeft className="h-4 w-4" />
            </Link>
            <Link
              href={isEnglish ? "/en/collaboration" : "/collaboration"}
              className="rounded-xl border border-gray-200 px-5 py-3 font-medium text-gray-800 transition hover:bg-gray-100 dark:border-white/10 dark:text-white dark:hover:bg-white/5"
            >
              {isEnglish ? "How I work" : "روش همکاری"}
            </Link>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
