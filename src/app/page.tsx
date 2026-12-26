import About from "@/components/about-clean";
import Contact from "@/components/contact";
import FallingSakura from "@/components/FallingSakura";
import Footer from "@/components/footer";
import Header from "@/components/header";
import Hero from "@/components/hero";
import Loader from "@/components/Loader";
import Projects from "@/components/projects";
import Skills from "@/components/skills";

export default function HomePage() {
  return (
    <>
      <Loader />
      <FallingSakura />
      <Header />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
