import { Outfit, Vazirmatn } from "next/font/google";
import type { Metadata } from "next";
import "../globals.css";
import ThemeInitializer from "@/components/ThemeInitializer";
import MotionPreferences from "@/components/MotionPreferences";
import Navbar from "@/components/Navbar";
import ScrollProgress from "@/components/ScrollProgress";
import SiteHeader from "@/components/SiteHeader";
import { SITE_URL } from "@/lib/site";

const outfit = Outfit({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-outfit",
});

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  display: "swap",
  variable: "--font-vazirmatn",
});

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE_URL}/`),
  title: {
    default: "Farzad Vatandoust",
    template: "%s | Farzad Vatandoust",
  },
  description:
    "Farzad Vatandoust is a front-end developer building thoughtful web interfaces with React, Next.js, and TypeScript.",
  authors: [{ name: "Farzad Vatandoust", url: "https://github.com/VfarzadV" }],
  creator: "Farzad Vatandoust",
  alternates: {
    canonical: "/en/",
    languages: { fa: "/", en: "/en/" },
  },
  openGraph: {
    title: "Farzad Vatandoust",
    description:
      "Selected web development projects and skills by Farzad Vatandoust.",
    url: `${SITE_URL}/en`,
    siteName: "VfarzadV",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-preview.jpg",
        width: 1200,
        height: 630,
        alt: "Farzad Vatandoust, front-end developer",
      },
    ],
  },
};

export default function EnglishRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    url: `${SITE_URL}/en`,
    name: "VfarzadV",
    description: "Portfolio of Farzad Vatandoust, front-end developer.",
    inLanguage: "en",
  };

  return (
    <html
      lang="en"
      dir="ltr"
      className={`${outfit.variable} ${vazirmatn.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-outfit bg-white text-gray-900 dark:bg-[#09090b] dark:text-white antialiased overflow-x-hidden transition-colors duration-300">
        <ThemeInitializer />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-blue-600 focus:px-4 focus:py-3 focus:text-white"
        >
          Skip to main content
        </a>
        <MotionPreferences>
          <ScrollProgress locale="en" />
          <SiteHeader locale="en" />
          <Navbar locale="en" />
          <div className="lg:pl-16">{children}</div>
        </MotionPreferences>
      </body>
    </html>
  );
}
