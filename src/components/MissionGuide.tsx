import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { GUIDE_STOPS, type GuideStop } from '../data/portfolioData';

interface MissionGuideProps {
  activeProjectId: string | null;
  onFocusProject: (projectId: string | null) => void;
  tourTrigger: number;
}

export default function MissionGuide({
  activeProjectId,
  onFocusProject,
  tourTrigger
}: MissionGuideProps) {
  const [stopIndex, setStopIndex] = useState(0);
  const [minimized, setMinimized] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 760 : false
  );
  const [motionPaused, setMotionPaused] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 180, damping: 24 });
  const rocketPitch = useTransform(smoothProgress, [0, 0.35, 0.7, 1], [-12, 8, -6, 0]);

  const currentStop: GuideStop = GUIDE_STOPS[stopIndex] ?? GUIDE_STOPS[0];

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    GUIDE_STOPS.forEach((stop, index) => {
      const target = document.querySelector(stop.targetSelector);
      if (!target) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setStopIndex(index);
              if (stop.projectId) {
                onFocusProject(stop.projectId);
              } else {
                onFocusProject(null);
              }
            }
          });
        },
        { rootMargin: '-38% 0px -48% 0px', threshold: 0 }
      );
      observer.observe(target);
      observers.push(observer);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, [onFocusProject]);

  useEffect(() => {
    if (!activeProjectId) return;
    const matchIndex = GUIDE_STOPS.findIndex((s) => s.projectId === activeProjectId);
    if (matchIndex >= 0) {
      setStopIndex(matchIndex);
    }
  }, [activeProjectId]);

  const flyToStop = (nextIndex: number) => {
    const targetStop = GUIDE_STOPS[nextIndex];
    if (!targetStop) return;
    setStopIndex(nextIndex);
    setMinimized(false);
    if (targetStop.projectId) {
      onFocusProject(targetStop.projectId);
    } else {
      onFocusProject(null);
    }
    const el = document.querySelector(targetStop.targetSelector);
    if (el) {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
    }
  };

  useEffect(() => {
    if (tourTrigger > 0) {
      flyToStop(1);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tourTrigger]);

  const nextIndex = (stopIndex + 1) % GUIDE_STOPS.length;

  return (
    <aside className="mission-guide" aria-label="Interactive AK-01 tour companion">
      <AnimatePresence mode="wait">
        {minimized ? (
          <motion.button
            key="guide-pill"
            type="button"
            className="guide-pill"
            onClick={() => setMinimized(false)}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            aria-label="Open AK-01 rocket guide"
          >
            <span className="guide-pill-dot" aria-hidden="true" />
            <span>AK-01 Guide</span>
          </motion.button>
        ) : (
          <motion.div
            key="guide-card"
            className="guide-card"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="guide-top">
              <div className="guide-avatar-wrap">
                <motion.div
                  className="guide-rocket-bot"
                  style={motionPaused ? undefined : { rotate: rocketPitch }}
                  animate={motionPaused ? { y: 0 } : { y: [0, -3, 0] }}
                  transition={motionPaused ? undefined : { duration: 2.2, repeat: 2, ease: 'easeInOut' }}
                >
                  <svg width="40" height="40" viewBox="0 0 48 48" fill="none" aria-hidden="true">
                    <path d="M24 5C18.5 11 16 18 16 26H32C32 18 29.5 11 24 5Z" fill="#1B1B1D" stroke="#F5F4F0" strokeWidth="2" />
                    <rect x="19" y="16" width="10" height="6" rx="3" fill="#141414" stroke="#E36B5B" strokeWidth="1.5" />
                    <circle cx="22" cy="19" r="1.2" fill="#F5F4F0" />
                    <circle cx="26" cy="19" r="1.2" fill="#F5F4F0" />
                    <path d="M16 23L10 29L16 29V23Z" fill="#E36B5B" />
                    <path d="M32 23L38 29L32 29V23Z" fill="#E36B5B" />
                    <path d="M20 26L22 31H26L28 26H20Z" fill="#6E6D74" />
                    <path d="M22 33L24 41L26 33H22Z" fill="#E36B5B" />
                  </svg>
                </motion.div>
                <div>
                  <span className="mono-label" style={{ display: 'block', fontSize: '0.7rem' }}>
                    AK-01 Guide · {stopIndex + 1}/{GUIDE_STOPS.length}
                  </span>
                  <div className="guide-stop-title">{currentStop.label}</div>
                </div>
              </div>
              <div className="guide-header-btns">
                <button
                  type="button"
                  className="guide-icon-btn"
                  aria-pressed={motionPaused}
                  aria-label={motionPaused ? 'Resume guide motion' : 'Pause guide motion'}
                  onClick={() => setMotionPaused((prev) => !prev)}
                >
                  {motionPaused ? 'Play' : 'Pause'}
                </button>
                <button
                  type="button"
                  className="guide-icon-btn"
                  aria-label="Minimize guide"
                  onClick={() => setMinimized(true)}
                >
                  Hide
                </button>
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.p
                key={currentStop.id}
                className="guide-callout"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18 }}
              >
                {currentStop.callout}
              </motion.p>
            </AnimatePresence>

            <div className="guide-actions">
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => flyToStop(nextIndex)}
              >
                {nextIndex === 0 ? 'Restart Tour' : `Fly to ${GUIDE_STOPS[nextIndex].label}`}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </aside>
  );
}
