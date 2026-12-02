import { Vazirmatn, Outfit } from "next/font/google";
import type { Metadata } from "next";
import "./globals.css";
import ThemeInitializer from "@/components/ThemeInitializer";
import MotionPreferences from "@/components/MotionPreferences";
import { SITE_URL } from "@/lib/site";

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  display: "swap",
  variable: "--font-vazirmatn",
});

const outfit = Outfit({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE_URL}/`),
  title: {
    default: "فرزاد وطن‌دوست | توسعه‌دهنده فرانت‌اند",
    template: "%s | فرزاد وطن‌دوست",
  },
  description:
    "فرزاد وطن‌دوست، توسعه‌دهنده فرانت‌اند در تهران؛ سازنده رابط‌های کاربری مدرن با React، Next.js و TypeScript. نمونه‌کارها و راه‌های همکاری.",
  keywords: [
    "VfarzadV",
    "توسعه‌دهنده فرانت‌اند",
    "برنامه‌نویس وب",
    "Front-end Developer",
    "React",
    "Next.js",
    "Tailwind CSS",
    "TypeScript",
    "Tehran",
  ],
  authors: [{ name: "VfarzadV", url: "https://github.com/VfarzadV" }],
  creator: "Farzad",
  icons: {
    apple: "/apple-touch-icon.png",
  },
  appleWebApp: {
    capable: true,
    title: "VfarzadV",
    statusBarStyle: "black-translucent",
  },
  openGraph: {
    title: "فرزاد وطن‌دوست | توسعه‌دهنده فرانت‌اند",
    description: "پورتفولیو و نمونه‌کارهای فرزاد وطن‌دوست در توسعه وب با React و Next.js.",
    url: SITE_URL,
    siteName: "VfarzadV Portfolio",
    locale: "fa_IR",
    type: "website",
    images: [
      {
        url: "/og-image.jpg", 
        width: 960,
        height: 1280,
        alt: "VfarzadV Portfolio Preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "فرزاد وطن‌دوست | توسعه‌دهنده فرانت‌اند",
    description: "نمونه‌کارهای فرزاد وطن‌دوست در توسعه وب با React و Next.js.",
    images: ["/og-image.jpg"],
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "VfarzadV Portfolio",
        description: "نمونه کارها و مهارت‌های توسعه وب",
        inLanguage: "fa-IR",
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: "VfarzadV",
        url: SITE_URL,
        jobTitle: "Front-end Developer",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Tehran",
          addressCountry: "IR",
        },
        knowsAbout: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
        sameAs: ["https://github.com/VfarzadV", "https://t.me/VfarzadV"],
      },
    ],
  };

  return (
    <html
      lang="fa"
      dir="rtl"
      className={`${vazirmatn.variable} ${outfit.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-vazirmatn bg-white text-gray-900 dark:bg-[#09090b] dark:text-white antialiased overflow-x-hidden transition-colors duration-300">
        <ThemeInitializer />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:right-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-blue-600 focus:px-4 focus:py-3 focus:text-white"
        >
          رفتن به محتوای اصلی
        </a>
        <MotionPreferences>{children}</MotionPreferences>
      </body>
    </html>
  );
}
