import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import PublicationsPreview from "@/components/PublicationsPreview";
import Skills from "@/components/Skills";
import Recognition from "@/components/Recognition";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import SocialRail from "@/components/SocialRail";

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <SocialRail />
      <Hero />
      <About />
      <Education />
      <Experience />
      <Projects />
      <PublicationsPreview />
      <Skills />
      <Recognition />
      <Contact />
      <Footer />
    </main>
  );
};

export default Index;
