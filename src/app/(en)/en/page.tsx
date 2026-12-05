import Hero from "@/components/Hero";
import AboutSection from "@/components/AboutSection";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import HomeMore from "@/components/HomeMore";
import Contact from "@/components/Contact";

export default function EnglishHomePage() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      lang="en"
      dir="ltr"
      className="relative min-h-screen overflow-hidden bg-white text-gray-900 transition-colors duration-300 selection:bg-blue-600 selection:text-white dark:bg-[#09090b] dark:text-white"
    >
      <Hero locale="en" />
      <AboutSection locale="en" />
      <Experience locale="en" />
      <Skills locale="en" />
      <Projects locale="en" />
      <HomeMore locale="en" />
      <Contact locale="en" />
    </main>
  );
}
