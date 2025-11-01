import ThemeToggle from "../components/ThemeToggle";
import StarBackground from "../components/StarBackground";
import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import AboutSection from "../components/AboutSection";
import SkillsSection from "../components/SkillsSection";
import ProjectsSection from "../components/ProjectsSection";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";
import ScrollFadeIn from "../components/ScrollFadeIn";

const Home = () => {
  return (
    <div className="min-h-screen overflow-x-hidden bg-background text-foreground">
      {/* Theme Toggle */}
      <ThemeToggle />

      {/* Background Effects */}
      <StarBackground />

      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <main>
        <HeroSection />
        <ScrollFadeIn>
          <AboutSection />
        </ScrollFadeIn>
        <ScrollFadeIn>
          <SkillsSection />
        </ScrollFadeIn>
        <ScrollFadeIn>
          <ProjectsSection />
        </ScrollFadeIn>
        <ScrollFadeIn>
          <ContactSection />
        </ScrollFadeIn>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Home;
