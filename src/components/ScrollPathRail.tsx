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
        <line x1="12" y1="0" x2="12" y2="240" stroke="#293e55" strokeWidth="2" />
        <motion.line
          x1="12"
          y1="0"
          x2="12"
          y2="240"
          stroke="#5eead4"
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
