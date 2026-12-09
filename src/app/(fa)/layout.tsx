import { Vazirmatn, Outfit } from "next/font/google";
import type { Metadata } from "next";
import "../globals.css";
import ThemeInitializer from "@/components/ThemeInitializer";
import MotionPreferences from "@/components/MotionPreferences";
import Navbar from "@/components/Navbar";
import ScrollProgress from "@/components/ScrollProgress";
import SiteHeader from "@/components/SiteHeader";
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
    default: "VfarzadV",
    template: "%s | VfarzadV",
  },
  description:
    "فرزاد وطن‌دوست، توسعه‌دهنده فرانت‌اند در تهران؛ نمونه‌کارهای طراحی و توسعه رابط‌های وب با React، Next.js و TypeScript. آماده همکاری در پروژه‌های وب.",
  authors: [{ name: "فرزاد وطن‌دوست", url: "https://github.com/VfarzadV" }],
  creator: "فرزاد وطن‌دوست",
  icons: {
    icon: [
      {
        url: "/pwa-192.png",
        sizes: "192x192",
        type: "image/png",
      },
    ],
    apple: "/apple-touch-icon.png",
  },
  appleWebApp: {
    capable: true,
    title: "VfarzadV",
    statusBarStyle: "black-translucent",
  },
  openGraph: {
    title: "VfarzadV",
    description:
      "نمونه‌کارهای فرزاد وطن‌دوست، توسعه‌دهنده فرانت‌اند در تهران؛ طراحی و توسعه وب با React، Next.js و TypeScript.",
    url: SITE_URL,
    siteName: "VfarzadV",
    locale: "fa_IR",
    type: "website",
    images: [
      {
        url: "/og-preview.jpg",
        width: 1200,
        height: 630,
        alt: "فرزاد وطن‌دوست، توسعه‌دهنده فرانت‌اند",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "VfarzadV",
    description:
      "نمونه‌کارهای فرزاد وطن‌دوست، توسعه‌دهنده فرانت‌اند در تهران؛ طراحی و توسعه وب با React، Next.js و TypeScript.",
    images: ["/og-preview.jpg"],
  },
  alternates: {
    canonical: "/",
    languages: { fa: "/", en: "/en/" },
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
        name: "VfarzadV",
        alternateName: "فرزاد وطن‌دوست",
        description: "نمونه کارها و مهارت‌های توسعه وب",
        inLanguage: "fa-IR",
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: "فرزاد وطن‌دوست",
        alternateName: ["Farzad Vatandoust", "VfarzadV", "vfarzadv"],
        url: SITE_URL,
        jobTitle: "توسعه‌دهنده فرانت‌اند",
        image: `${SITE_URL}/og-preview.jpg`,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Tehran",
          addressCountry: "IR",
        },
        knowsAbout: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
        sameAs: [
          "https://vfarzadv.github.io/",
          "https://github.com/vfarzadv",
          "https://codepen.io/vfarzadv",
          "https://dev.to/vfarzadv",
          "https://hashnode.com/@vfarzadv",
          "https://virgool.io/@vfarzadv",
          "https://medium.com/@vfarzadv",
          "https://medium.com/vfarzadv",
          "https://stackoverflow.com/users/33365399/vfarzadv",
          "https://app.daily.dev/vfarzadv",
          "https://www.linkedin.com/in/vfarzadv",
          "https://x.com/vfarzadv",
          "https://www.threads.net/@vfarzadv",
          "https://www.youtube.com/@vfarzadv",
          "https://www.instagram.com/vfarzadv",
          "https://www.facebook.com/vfarzadv",
          "https://t.me/vfarzadv",
          "https://t.me/vfarzadv_ir",
        ],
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
        <MotionPreferences>
          <ScrollProgress locale="fa" />
          <SiteHeader locale="fa" />
          <Navbar locale="fa" />
          <div className="lg:pl-16">{children}</div>
        </MotionPreferences>
      </body>
    </html>
  );
}
