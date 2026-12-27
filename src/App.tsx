import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProblemSection } from './components/ProblemSection';
import { SolutionSection } from './components/SolutionSection';
import { FeaturesSection } from './components/FeaturesSection';
import { TimelineSection } from './components/TimelineSection';
import { GpsGlobeSection } from './components/GpsGlobeSection';
import { AppPreviewSection } from './components/AppPreviewSection';
import { TechStackSection } from './components/TechStackSection';
import { DashboardPreviewSection } from './components/DashboardPreviewSection';
import { ImpactSection } from './components/ImpactSection';
import { TeamSection } from './components/TeamSection';
import { CtaSection } from './components/CtaSection';
import { Footer } from './components/Footer';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#07111F] text-[#F1F5F9]">
        <Navbar />
        <main>
          <HeroSection />
          <ProblemSection />
          <SolutionSection />
          <FeaturesSection />
          <TimelineSection />
          <GpsGlobeSection />
          <AppPreviewSection />
          <TechStackSection />
          <DashboardPreviewSection />
          <ImpactSection />
          <TeamSection />
          <CtaSection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
