import { type RefObject, useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

interface ScrollPathRailProps {
  containerRef: RefObject<HTMLElement | null>;
}

const WAYPOINTS = [
  { id: 'home', label: 'Intro' },
  { id: 'about', label: 'About' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'work', label: 'Work' },
  { id: 'credentials', label: 'Credentials' },
  { id: 'contact', label: 'Contact' }
];

export function SectionConnector({ label }: { label: string }) {
  return (
    <div className="section-connector" aria-hidden="true">
      <svg className="connector-svg" viewBox="0 0 120 76" fill="none">
        <path
          d="M60 0 C60 28, 36 32, 60 44 C84 56, 60 60, 60 76"
          stroke="#2C2C30"
          strokeWidth="2"
        />
        <motion.path
          d="M60 0 C60 28, 36 32, 60 44 C84 56, 60 60, 60 76"
          stroke="#E36B5B"
          strokeWidth="2.4"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0.35 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.circle
          cx="60"
          cy="44"
          r="4"
          fill="#E36B5B"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.3, delay: 0.35 }}
        />
      </svg>
      <span className="connector-pill">{label}</span>
    </div>
  );
}

export default function ScrollPathRail({ containerRef }: ScrollPathRailProps) {
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end']
  });
  const pathLength = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001
  });

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    WAYPOINTS.forEach((wp, index) => {
      const target = document.getElementById(wp.id);
      if (!target) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveIndex(index);
            }
          });
        },
        { rootMargin: '-38% 0px -50% 0px', threshold: 0 }
      );
      observer.observe(target);
      observers.push(observer);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  };

  return (
    <div className="journey-rail-wrap" aria-label="Section progression path">
      <svg
        className="journey-rail-svg"
        viewBox="0 0 24 240"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <line x1="12" y1="0" x2="12" y2="240" stroke="#2C2C30" strokeWidth="2" />
        <motion.line
          x1="12"
          y1="0"
          x2="12"
          y2="240"
          stroke="#E36B5B"
          strokeWidth="2.5"
          style={{ pathLength }}
        />
      </svg>

      <nav className="journey-waypoints" aria-label="Journey waypoints">
        {WAYPOINTS.map((wp, index) => {
          const reached = index <= activeIndex;
          const current = index === activeIndex;
          return (
            <button
              key={wp.id}
              type="button"
              className={`journey-dot-btn ${reached ? 'is-reached' : ''} ${current ? 'is-current' : ''}`}
              onClick={() => jumpTo(wp.id)}
              aria-label={`Jump to ${wp.label}`}
              aria-current={current ? 'step' : undefined}
              title={wp.label}
            >
              <span className="journey-dot" aria-hidden="true" />
              <span className="journey-dot-label">{wp.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
