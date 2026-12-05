import type { Metadata } from "next";
import AboutPage from "@/app/(fa)/about/page";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Farzad Vatandoust, his front-end development work, and his approach to building web products.",
  alternates: {
    canonical: "/en/about/",
    languages: { fa: "/about/", en: "/en/about/" },
  },
};

export default function EnglishAboutPage() {
  return <AboutPage locale="en" />;
}
