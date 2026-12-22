import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import StackGrid from "@/components/StackGrid";
import About from "@/components/About";
import Footer, { ContactCard } from "@/components/Footer";
import ExplodedLaptop from "@/components/ExplodedLaptop";
import { SectionDivider } from "@/components/MotionEffects";

export default function Home() {
  return (
    <>
      <Header />
      <main className="page-canvas">
        <div className="page-grid-bg" aria-hidden="true" />
        <div className="page-ambient-glow" aria-hidden="true" />

        <div className="container split-layout">
          <div className="split-layout__main">
            <Hero />
            <Projects />
            <StackGrid />
          </div>

          <ExplodedLaptop />
        </div>

        <div className="container bottom-grid">
          <SectionDivider />
          <About />
          <ContactCard />
        </div>
      </main>
      <Footer />
    </>
  );
}
