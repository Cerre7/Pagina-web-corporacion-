import Header from "../components/Header";
import Hero from "../components/Hero";
import ProjectsSection from "../components/ProjectsSection";
import BenefitsSection from "../components/BenefitsSection";
import AboutSection from "../components/AboutSection";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";

export default function HomePage() {
  return (
    <main className="bg-white text-slate-800">
      <Header />
      <Hero />
      <ProjectsSection />
      <BenefitsSection />
      <AboutSection />
      <ContactSection />
      <Footer />
    </main>
  );
}