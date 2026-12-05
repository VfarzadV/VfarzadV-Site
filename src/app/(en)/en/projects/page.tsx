import type { Metadata } from "next";
import ProjectsPage from "@/app/(fa)/projects/page";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected web development projects by Farzad Vatandoust, built with React and Next.js.",
  alternates: {
    canonical: "/en/projects/",
    languages: { fa: "/projects/", en: "/en/projects/" },
  },
};

export default function EnglishProjectsPage() {
  return <ProjectsPage locale="en" />;
}
