import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { FluidCursor } from "@/components/FluidCursor";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { CaseStudies } from "@/components/sections/CaseStudies";
import { Services } from "@/components/sections/Services";
import { Studio } from "@/components/sections/Studio";
import { Contact } from "@/components/sections/Contact";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "IKSD Consulting — Conseil & stratégie IT en management d'organisation" },
      {
        name: "description",
        content:
          "IKSD Consulting accompagne les entreprises du Mali dans leur transformation digitale : conseil, développement, infrastructures et data, avec une expertise IT et Open Source depuis 2014.",
      },
      { property: "og:title", content: "IKSD Consulting" },
      {
        property: "og:description",
        content:
          "Entreprise de Services du Numérique (ESN) au Mali — conseil, développement, infrastructures et data.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <SmoothScroll />
      <FluidCursor />
      <Navbar />
      <main className="relative">
        <Hero />
        <Marquee />
        <CaseStudies />
        <Services />
        <Studio />
        <Contact />
      </main>
    </>
  );
}
