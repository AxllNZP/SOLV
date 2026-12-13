import AiTeaser from "@/components/landing/AiTeaser";
import Contact from "@/components/landing/Contact";
import DataFlow from "@/components/landing/DataFlow";
import Founder from "@/components/landing/Founder";
import Hero from "@/components/landing/Hero";
import Methodology from "@/components/landing/Methodology";
import Problems from "@/components/landing/Problems";
import Products from "@/components/landing/Products";
import ProjectsSection from "@/components/landing/ProjectsSection";

export default function HomeView() {
  return (
    <main>
      <Hero />
      <Problems />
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
