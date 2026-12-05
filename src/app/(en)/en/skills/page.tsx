import type { Metadata } from "next";
import SkillsPage from "@/app/(fa)/skills/page";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "Explore Farzad Vatandoust’s front-end development skills and tools.",
  alternates: {
    canonical: "/en/skills/",
    languages: { fa: "/skills/", en: "/en/skills/" },
  },
};

export default function EnglishSkillsPage() {
  return <SkillsPage locale="en" />;
}
