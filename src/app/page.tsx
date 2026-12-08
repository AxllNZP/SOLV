import Contact from "@/components/landing/Contact";
import DataFlow from "@/components/landing/DataFlow";
import Founder from "@/components/landing/Founder";
import Hero from "@/components/landing/Hero";
import Methodology from "@/components/landing/Methodology";
import Products from "@/components/landing/Products";
import Solutions from "@/components/landing/Solutions";

export default function Home() {
  return (
    <main>
      <Hero />
      <Products />
      <DataFlow />
      <Founder />
      <Solutions />
      <Methodology />
      <Contact />
    </main>
  );
}
