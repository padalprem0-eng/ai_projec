/* ═══════════════════════════════════════════════════════════════════
   MAIN PAGE — Assembles all sections into the single-page portfolio.
   Dynamic imports for CustomCursor & ScrollProgress to avoid SSR
   issues with browser-only APIs (window, document).
   ═══════════════════════════════════════════════════════════════════ */

"use client";

import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

/* Dynamic imports — SSR disabled for browser-only components */
const CustomCursor = dynamic(() => import("@/components/CustomCursor"), {
  ssr: false,
});
const ScrollProgress = dynamic(() => import("@/components/ScrollProgress"), {
  ssr: false,
});

export default function Home() {
  return (
    <>
      {/* Custom cursor overlay (desktop only) */}
      <CustomCursor />

      {/* Side scroll progress indicator */}
      <ScrollProgress />

      {/* Sticky glass navigation */}
      <Navbar />

      {/* Main content sections */}
      <main className="flex-1">
        {/* 1. Hero — Full-screen 3D immersive */}
        <Hero />

        {/* 2. About Me — Bio, photo, tilt effect */}
        <About />

        {/* 3. Skills — 3D interactive skill cloud */}
        <Skills />

        {/* 4. Projects — 3D card grid with modals */}
        <Projects />

        {/* 5. Education & Certifications — 3D timeline */}
        <Education />

        {/* 6. Contact — 3D form with particle success */}
        <Contact />
      </main>

      {/* 7. Footer — Minimal, 3D social icons */}
      <Footer />
    </>
  );
}
