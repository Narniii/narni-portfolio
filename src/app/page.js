import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import CustomCursor from "@/components/CustomCursor";

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      <CustomCursor />
      <Navbar />

      <Hero />

      <About />

      <Skills />

      {/* <Experience /> */}

      <Projects />

      <Contact />

      <footer className="border-t border-white/5 px-6 py-8 text-center text-sm text-zinc-600">
        © 2026 Narin. All rights reserved.
      </footer>
    </main>
  );
}
