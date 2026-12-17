"use client";

import AiTeaser from "@/components/landing/AiTeaser";
import Capabilities from "@/components/landing/Capabilities";
import Contact from "@/components/landing/Contact";
import DataFlow from "@/components/landing/DataFlow";
import Founder from "@/components/landing/Founder";
import Hero from "@/components/landing/Hero";
import Methodology from "@/components/landing/Methodology";
import Problems from "@/components/landing/Problems";
import Products from "@/components/landing/Products";
import ProjectsSection from "@/components/landing/ProjectsSection";
import WebPages from "@/components/landing/WebPages";
import { useReveal } from "@/hooks/useReveal";
import { useSpotlight } from "@/hooks/useSpotlight";

export default function HomeView() {
  const reveal = useReveal<HTMLDivElement>();
  const spotlight = useSpotlight<HTMLElement>();

  return (
    <main ref={spotlight}>
      <div ref={reveal}>
      <Hero />
      <Capabilities />
      <Problems />
      <Products />
      <WebPages />
      <DataFlow />
      <ProjectsSection />
      <AiTeaser />
      <Founder />
      <Methodology />
      <Contact />
      </div>
    </main>
  );
}
