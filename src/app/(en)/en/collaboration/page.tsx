import type { Metadata } from "next";
import CollaborationPage from "@/app/(fa)/collaboration/page";

export const metadata: Metadata = {
  title: "Work Together",
  description:
    "Learn about Farzad Vatandoust’s collaboration principles and project process.",
  alternates: {
    canonical: "/en/collaboration/",
    languages: { fa: "/collaboration/", en: "/en/collaboration/" },
  },
};

export default function EnglishCollaborationPage() {
  return <CollaborationPage locale="en" />;
}
