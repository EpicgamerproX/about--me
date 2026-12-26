import { MotionConfig } from 'framer-motion';
import { CustomCursor } from './components/CustomCursor';
import { ScrollProgress } from './components/ScrollProgress';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ExpertiseSection } from './components/ExpertiseSection';
import { TechStackSection } from './components/TechStackSection';
import { ProjectsSection } from './components/ProjectsSection';
import { BeyondTechSection } from './components/BeyondTechSection';
import { CurrentlyExploringSection } from './components/CurrentlyExploringSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#080808] text-[#F1F1F1]">
        {/* Distressed editorial film grain overlay */}
        <div className="grain-overlay" aria-hidden="true" />

        {/* Desktop crosshair cursor & top scroll progress */}
        <CustomCursor />
        <ScrollProgress />

        {/* Fixed industrial navigation */}
        <Navbar />

        <main id="main-content">
          <HeroSection />
          <AboutSection />
          <ExpertiseSection />
          <TechStackSection />
          <ProjectsSection />
          <BeyondTechSection />
          <CurrentlyExploringSection />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
