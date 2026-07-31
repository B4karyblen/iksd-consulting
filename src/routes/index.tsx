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
      { title: "Aurora Studio — Cinematic digital experiences" },
      {
        name: "description",
        content:
          "Aurora is a digital studio crafting cinematic brand systems, motion design and 3D web experiences for ambitious brands.",
      },
      { property: "og:title", content: "Aurora Studio" },
      {
        property: "og:description",
        content: "Cinematic brand systems, motion and 3D for ambitious brands.",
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
