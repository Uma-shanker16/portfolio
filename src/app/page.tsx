"use client";

import { useScroll } from "framer-motion";
import { useRef } from "react";
import ScrollyCanvas from "@/components/ScrollyCanvas";
import Overlay from "@/components/Overlay";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";
import Navbar from "@/components/Navbar";

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <main className="bg-neutral-950 min-h-screen">
      <Navbar />

      {/* 1. Hero / Scrollytelling Intro */}
      <div ref={containerRef} className="relative h-[500vh]">
        <ScrollyCanvas scrollYProgress={scrollYProgress} />
        <Overlay scrollYProgress={scrollYProgress} />
      </div>

      {/* 2. About Me */}
      <section id="about">
        <About />
      </section>

      {/* 3. Experience */}
      <section id="experience">
        <Experience />
      </section>

      {/* 4. Selected Work */}
      <section id="work">
        <Projects />
      </section>

      {/* 5. Certifications */}
      <section id="certifications">
        <Certifications />
      </section>

      {/* 6. Contact */}
      <section id="contact">
        <Contact />
      </section>
    </main>
  );
}
