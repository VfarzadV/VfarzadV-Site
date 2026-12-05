import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  ClipboardList,
  Code2,
  MessageSquareText,
} from "lucide-react";
import type { Locale } from "@/lib/i18n";
import ScrollReveal from "./ScrollReveal";

const strengths = {
  fa: [
  {
    title: "توجه به تجربه‌ی کاربر",
    description:
      "رابط باید قابل فهم و خوش‌استفاده باشد؛ نه فقط از نظر ظاهری جذاب.",
    icon: <MessageSquareText className="h-5 w-5" />,
  },
  {
    title: "کد خوانا و قابل توسعه",
    description:
      "ساختار مناسب کمک می‌کند نگهداری و اضافه‌کردن قابلیت‌های بعدی ساده‌تر باشد.",
    icon: <Code2 className="h-5 w-5" />,
  },
  {
    title: "دقت در جزئیات",
    description:
      "واکنش‌گرایی، عملکرد و دسترس‌پذیری در کنار ظاهر پروژه بررسی می‌شوند.",
    icon: <CheckCircle2 className="h-5 w-5" />,
  },
  ],
  en: [
    {
      title: "User-focused experiences",
      description:
        "An interface should be clear and enjoyable to use, not only visually appealing.",
      icon: <MessageSquareText className="h-5 w-5" />,
    },
    {
      title: "Readable, maintainable code",
      description:
        "A thoughtful structure makes future improvements easier to implement.",
      icon: <Code2 className="h-5 w-5" />,
    },
    {
      title: "Care for the details",
      description:
        "Responsive layouts, performance, and accessibility matter alongside visual design.",
      icon: <CheckCircle2 className="h-5 w-5" />,
    },
  ],
};

const workSteps = {
  fa: [
    "شناخت نیاز و هدف پروژه",
    "تعیین محدوده و اولویت‌ها",
    "پیاده‌سازی و بازبینی مرحله‌ای",
    "تحویل و برنامه‌ریزی ادامه‌ی کار",
  ],
  en: [
    "Understand the project goals",
    "Agree on scope and priorities",
    "Build and review in stages",
    "Deliver and plan next steps",
  ],
};

export default function HomeMore({ locale = "fa" }: { locale?: Locale }) {
  const isEnglish = locale === "en";

  return (
    <>
      <section
        id="why-choose"
        className="relative px-6 py-24"
        dir={isEnglish ? "ltr" : "rtl"}
        aria-labelledby="why-choose-home-title"
      >
        <ScrollReveal className="container mx-auto max-w-6xl">
          <div className="mb-12 max-w-3xl">
            <p className="mb-4 text-sm font-semibold text-purple-700 dark:text-purple-300">
              {isEnglish ? "Principles behind my work" : "ارزش‌هایی که در کارم دنبال می‌کنم"}
            </p>
            <h2
              id="why-choose-home-title"
              className="text-3xl font-black text-gray-900 dark:text-white sm:text-4xl"
            >
              {isEnglish ? "Why work with me?" : "چرا همکاری با من؟"}
            </h2>
            <p className="mt-5 leading-8 text-gray-600 dark:text-gray-400">
              {isEnglish
                ? "I aim to keep the process clear and make technical decisions that support the project’s goals and its users."
                : "من سعی می‌کنم مسیر ساخت محصول شفاف باشد و تصمیم‌های فنی در خدمت هدف پروژه و نیاز کاربر قرار بگیرند."}
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {strengths[locale].map((strength) => (
              <article
                key={strength.title}
                className="rounded-3xl border border-gray-200 bg-white/70 p-7 shadow-sm transition hover:-translate-y-1 hover:border-blue-500/30 dark:border-white/10 dark:bg-white/[0.03]"
              >
                <div className="mb-5 inline-flex rounded-2xl bg-blue-500/10 p-3 text-blue-700 dark:text-blue-300">
                  {strength.icon}
                </div>
                <h3 className="mb-3 text-xl font-bold text-gray-900 dark:text-white">
                  {strength.title}
                </h3>
                <p className="leading-7 text-gray-600 dark:text-gray-400">
                  {strength.description}
                </p>
              </article>
            ))}
          </div>
        </ScrollReveal>
      </section>

      <section
        id="work-process"
        className="bg-gray-50 px-6 py-24 dark:bg-white/[0.02]"
        dir={isEnglish ? "ltr" : "rtl"}
        aria-labelledby="work-process-home-title"
      >
        <ScrollReveal className="container mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-center">
          <div>
            <p className="mb-4 text-sm font-semibold text-blue-700 dark:text-blue-300">
              {isEnglish ? "The collaboration process" : "مسیر همکاری"}
            </p>
            <h2
              id="work-process-home-title"
              className="text-3xl font-black text-gray-900 dark:text-white sm:text-4xl"
            >
              {isEnglish ? "From conversation to delivery" : "از گفت‌وگو تا تحویل"}
            </h2>
            <p className="mt-5 max-w-2xl leading-8 text-gray-600 dark:text-gray-400">
              {isEnglish
                ? "Every project is different, but clear steps help keep collaboration predictable and focused on real needs."
                : "هر پروژه شرایط خودش را دارد، اما داشتن مراحل روشن کمک می‌کند همکاری قابل پیش‌بینی و نتیجه‌ی نهایی نزدیک به نیاز واقعی باشد."}
            </p>
            <Link
              href={isEnglish ? "/en/collaboration" : "/collaboration"}
              className="mt-7 inline-flex items-center gap-2 font-medium text-blue-700 transition hover:text-blue-900 dark:text-blue-300 dark:hover:text-blue-200"
            >
              {isEnglish ? "See how we can work together" : "آشنایی با جزئیات همکاری"}
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </div>
          <ol className="space-y-3">
            {workSteps[locale].map((step, index) => (
              <li
                key={step}
                className="flex items-center gap-4 rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-[#09090b]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-700 dark:text-blue-300">
                  {index === 0 ? (
                    <MessageSquareText className="h-5 w-5" />
                  ) : (
                    <ClipboardList className="h-5 w-5" />
                  )}
                </span>
                <span className="font-medium text-gray-800 dark:text-gray-200">
                  {step}
                </span>
              </li>
            ))}
          </ol>
        </ScrollReveal>
      </section>
    </>
  );
}
