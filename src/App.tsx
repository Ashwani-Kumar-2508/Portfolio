import { useCallback, useRef, useState } from 'react';
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import StackSection from './components/StackSection';
import WorkSection from './components/WorkSection';
import CredentialsSection from './components/CredentialsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import MissionGuide from './components/MissionGuide';
import ScrollPathRail, { SectionConnector } from './components/ScrollPathRail';

export default function App() {
  const mainRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 260, damping: 30, restDelta: 0.001 });
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const [tourTrigger, setTourTrigger] = useState(0);

  const handleFocusProject = useCallback((projectId: string | null) => {
    setActiveProjectId(projectId);
  }, []);

  const handleSelectProject = useCallback((projectId: string) => {
    setActiveProjectId(projectId);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />
      <Navbar />
      <main id="main-content" ref={mainRef} className="main-journey">
        <ScrollPathRail containerRef={mainRef} />
        <Hero onStartTour={() => setTourTrigger((c) => c + 1)} />
        <SectionConnector label="01 / About Me" />
        <AboutSection />
        <SectionConnector label="02 / Capabilities" />
        <StackSection />
        <SectionConnector label="03 / Selected Work" />
        <WorkSection
          activeProjectId={activeProjectId}
          onSelectProject={handleSelectProject}
          tourTrigger={tourTrigger}
        />
        <SectionConnector label="04 / Credentials" />
        <CredentialsSection />
        <SectionConnector label="05 / Contact" />
        <ContactSection />
      </main>
      <Footer />
      <MissionGuide
        activeProjectId={activeProjectId}
        onFocusProject={handleFocusProject}
        tourTrigger={tourTrigger}
      />
    </MotionConfig>
  );
}
