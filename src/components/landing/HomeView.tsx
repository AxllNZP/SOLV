import AiTeaser from "@/components/landing/AiTeaser";
import Contact from "@/components/landing/Contact";
import DataFlow from "@/components/landing/DataFlow";
import Founder from "@/components/landing/Founder";
import Hero from "@/components/landing/Hero";
import Methodology from "@/components/landing/Methodology";
import Problems from "@/components/landing/Problems";
import Products from "@/components/landing/Products";
import ProjectsSection from "@/components/landing/ProjectsSection";
import WebPages from "@/components/landing/WebPages";

export default function HomeView() {
  return (
    <main>
      <Hero />
      <Problems />
      <WebPages />
      <Products />
      <DataFlow />
      <ProjectsSection />
      <AiTeaser />
      <Founder />
      <Methodology />
      <Contact />
    </main>
  );
}
