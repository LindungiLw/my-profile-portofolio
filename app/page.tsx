// app/page.tsx
import { Navigation } from "../components/Navigation";
import { Hero } from "../components/Hero";
import { About } from "../components/About";
import { Experience } from "../components/Experience";
import { Projects } from "../components/Projects";
import { Awards } from "../components/Awards";
import { Contact } from "../components/Contact";
import { Footer } from "../components/Footer";

export default function Home() {
  return (
    <div id="top" className="min-h-screen bg-main text-textMuted font-sans">
      <Navigation />

      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Awards />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
