import Hero from "@/components/Hero";
import AboutSection from "@/components/AboutSection";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import HomeMore from "@/components/HomeMore";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="min-h-screen bg-white dark:bg-[#09090b] text-gray-900 dark:text-white selection:bg-blue-600 dark:selection:bg-blue-500 selection:text-white relative overflow-hidden transition-colors duration-300"
    >
      <Hero locale="fa" />
      <AboutSection locale="fa" />
      <Experience locale="fa" />
      <Skills locale="fa" />
      <Projects locale="fa" />
      <HomeMore locale="fa" />
      <Contact locale="fa" />
    </main>
  );
}
