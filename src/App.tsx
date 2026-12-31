import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import { useRef } from 'react';
import ScrollPathRail from './components/ScrollPathRail';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import StackSection from './components/StackSection';
import WorkSection from './components/WorkSection';
import CredentialsSection from './components/CredentialsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  const mainRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 260, damping: 30, restDelta: 0.001 });
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />
      <Navbar />
      <main id="main-content" ref={mainRef}>
        <ScrollPathRail containerRef={mainRef} />
        <Hero />
        <AboutSection />
        <StackSection />
        <WorkSection />
        <CredentialsSection />
        <ContactSection />
      </main>
      <Footer />
    </MotionConfig>
  );
}
