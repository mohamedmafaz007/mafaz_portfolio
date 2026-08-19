import { createFileRoute } from "@tanstack/react-router";
import { Toaster } from "@/components/ui/sonner";
import Nav from "@/components/portfolio/Nav";
import Hero from "@/components/portfolio/Hero";
import About from "@/components/portfolio/About";
import Skills from "@/components/portfolio/Skills";
import Offerings from "@/components/portfolio/Offerings";
import Experience from "@/components/portfolio/Experience";
import Projects from "@/components/portfolio/Projects";
import Contact from "@/components/portfolio/Contact";
import { useReveal } from "@/components/portfolio/useReveal";

const TITLE = "Mohamed Mafaz — Software Developer Portfolio";
const DESC =
  "Portfolio of Mohamed Mafaz, a software developer building web, mobile, AI/ML and IoT solutions with React, Flutter, Node.js and ESP32.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Portfolio,
});

function Portfolio() {
  useReveal();
  return (
    <main className="dark bg-background text-foreground selection:bg-cyan/30">
      <Nav />
      <Hero />
      <About />
      <Skills />
      <Offerings />
      <Experience />
      <Projects />
      <Contact />
      <Toaster />
    </main>
  );
}
