import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  ClipboardList,
  Code2,
  MessageSquareText,
  Rocket,
} from "lucide-react";

export const metadata: Metadata = {
  title: "همکاری",
  description:
    "با مزیت‌های همکاری با فرزاد وطن‌دوست و مراحل پیشبرد یک پروژه آشنا شوید.",
  alternates: {
    canonical: "/collaboration/",
    languages: { fa: "/collaboration/", en: "/en/collaboration/" },
  },
};

const reasons = [
  {
    title: "تمرکز بر نیاز واقعی",
    description:
      "پیش از شروع پیاده‌سازی، هدف پروژه و نیاز کاربران را روشن می‌کنیم.",
    icon: <MessageSquareText className="h-6 w-6" />,
  },
  {
    title: "توجه به کیفیت اجرا",
    description:
      "ساختار قابل نگهداری، واکنش‌گرایی و عملکرد مناسب بخشی از فرایند توسعه‌اند.",
    icon: <Code2 className="h-6 w-6" />,
  },
  {
    title: "ارتباط شفاف",
    description:
      "مراحل کار، اولویت‌ها و تصمیم‌های مهم در طول همکاری روشن و قابل پیگیری می‌مانند.",
    icon: <CheckCircle2 className="h-6 w-6" />,
  },
];

const steps = [
  {
    title: "گفت‌وگو و شناخت نیاز",
    description: "درباره‌ی هدف، مخاطب، امکانات و محدودیت‌های پروژه صحبت می‌کنیم.",
    icon: <MessageSquareText className="h-5 w-5" />,
  },
  {
    title: "تعریف مسیر اجرا",
    description: "دامنه‌ی کار و اولویت‌ها را مشخص می‌کنیم تا برنامه‌ی روشنی داشته باشیم.",
    icon: <ClipboardList className="h-5 w-5" />,
  },
  {
    title: "طراحی و توسعه",
    description: "راهکار را مرحله‌به‌مرحله می‌سازیم و در نقاط کلیدی بازبینی می‌کنیم.",
    icon: <Code2 className="h-5 w-5" />,
  },
  {
    title: "تحویل و ادامه مسیر",
    description: "نسخه‌ی نهایی را بررسی و تحویل می‌دهیم و درباره‌ی گام بعد تصمیم می‌گیریم.",
    icon: <Rocket className="h-5 w-5" />,
  },
];

export default function CollaborationPage({ locale = "fa" }: { locale?: import("@/lib/i18n").Locale }) {
  const isEnglish = locale === "en";

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="min-h-screen px-5 pb-20 pt-32 text-gray-900 dark:text-white sm:px-8"
      lang={isEnglish ? "en" : "fa"}
      dir={isEnglish ? "ltr" : "rtl"}
    >
      <div className="mx-auto max-w-6xl">
        <header className="mx-auto mb-16 max-w-3xl space-y-5 text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-purple-500/20 bg-purple-500/10 px-4 py-2 text-sm font-medium text-purple-700 dark:text-purple-300">
            <Rocket className="h-4 w-4" />
            {isEnglish ? "From idea to delivery" : "از ایده تا اجرا"}
          </p>
          <h1 className="text-4xl font-black leading-tight sm:text-5xl">
            {isEnglish ? "Work with " : "همکاری با "}
            <span className="bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent dark:from-blue-400 dark:to-purple-400">
              {isEnglish ? "me" : "من"}
            </span>
          </h1>
          <p className="text-lg leading-8 text-gray-600 dark:text-gray-300">
            {isEnglish
              ? "Good collaboration starts with clear communication and shared expectations. Learn about my approach and the steps we can take to move a project forward."
              : "همکاری خوب با گفت‌وگوی شفاف و انتظارات روشن شروع می‌شود. در این صفحه می‌توانی با رویکرد کاری و مراحل کلی پیشبرد پروژه آشنا شوی."}
          </p>
        </header>

        <section aria-labelledby="why-choose-title" className="mb-20">
          <div className="mb-8">
            <h2 id="why-choose-title" className="text-2xl font-black sm:text-3xl">
              {isEnglish ? "Why work with me?" : "چرا با من همکاری کنی؟"}
            </h2>
            <p className="mt-3 text-gray-600 dark:text-gray-400">
              {isEnglish
                ? "A few principles that guide my development process."
                : "چند اصل که در فرایند توسعه برایم اهمیت دارند."}
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {reasons.map((reason) => (
              <article
                key={reason.title}
                className="rounded-3xl border border-gray-200 bg-white/70 p-7 shadow-sm transition hover:-translate-y-1 hover:border-blue-500/30 dark:border-white/10 dark:bg-white/[0.03]"
              >
                <div className="mb-5 inline-flex rounded-2xl bg-blue-500/10 p-3 text-blue-600 dark:text-blue-300">
                  {reason.icon}
                </div>
                <h3 className="mb-3 text-xl font-bold">
                  {isEnglish
                    ? reason.title === "تمرکز بر نیاز واقعی"
                      ? "Focus on real needs"
                      : reason.title === "توجه به کیفیت اجرا"
                        ? "Care for implementation quality"
                        : "Clear communication"
                    : reason.title}
                </h3>
                <p className="leading-7 text-gray-600 dark:text-gray-400">
                  {isEnglish
                    ? reason.title === "تمرکز بر نیاز واقعی"
                      ? "We clarify the project’s goals and user needs before implementation begins."
                      : reason.title === "توجه به کیفیت اجرا"
                        ? "Maintainable structure, responsive layouts, and performance are part of the process."
                        : "Progress, priorities, and important decisions stay visible and easy to follow."
                    : reason.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="process-title">
          <div className="mb-8">
            <h2 id="process-title" className="text-2xl font-black sm:text-3xl">
              {isEnglish ? "How we work" : "مراحل همکاری"}
            </h2>
            <p className="mt-3 text-gray-600 dark:text-gray-400">
              {isEnglish
                ? "A general outline; details are shaped around each project."
                : "مسیر کلی کار؛ جزئیات هر پروژه با توجه به نیازهایش مشخص می‌شود."}
            </p>
          </div>
          <ol className="grid gap-4 sm:grid-cols-2">
            {steps.map((step, index) => (
              <li
                key={step.title}
                className="flex gap-4 rounded-2xl border border-gray-200 bg-white/70 p-6 dark:border-white/10 dark:bg-white/[0.03]"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-300">
                  {step.icon}
                </span>
                <div>
                  <p className="mb-2 text-xs font-bold tracking-wider text-blue-700 dark:text-blue-300">
                    {isEnglish ? `Step ${index + 1}` : `مرحله ${index + 1}`}
                  </p>
                  <h3 className="mb-2 font-bold">
                    {isEnglish
                      ? [
                          "Discovery & requirements",
                          "Planning the approach",
                          "Design & development",
                          "Delivery & next steps",
                        ][index]
                      : step.title}
                  </h3>
                  <p className="text-sm leading-7 text-gray-600 dark:text-gray-400">
                    {isEnglish
                      ? [
                          "Discuss the project goals, audience, features, and constraints.",
                          "Agree on scope and priorities to create a clear plan.",
                          "Build the solution in stages and review it at key points.",
                          "Review and deliver the result, then decide on what comes next.",
                        ][index]
                      : step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-16 flex flex-col items-center justify-between gap-5 rounded-3xl border border-blue-500/20 bg-linear-to-r from-blue-500/10 to-purple-500/10 p-7 sm:flex-row sm:p-10">
          <div>
            <h2 className="text-2xl font-black">
              {isEnglish ? "Have a project in mind?" : "ایده‌ای برای همکاری داری؟"}
            </h2>
            <p className="mt-2 text-gray-600 dark:text-gray-300">
              {isEnglish ? "Let’s talk about what you need." : "درباره‌ی نیاز پروژه‌ات صحبت کنیم."}
            </p>
          </div>
          <Link
            href={isEnglish ? "/en#contact" : "/#contact"}
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-medium text-white transition hover:bg-blue-500"
          >
            {isEnglish ? "Get in touch" : "ارتباط با من"}
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </section>
      </div>
    </main>
  );
}
