import { useEffect, useRef, useState } from 'react';

export default function OrbitalHero() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  const motion = useRef(true);

  useEffect(() => { motion.current = !paused; }, [paused]);

  useEffect(() => {
    const element = canvas.current!;
    let disposed = false;
    let stop: (() => void) | undefined;
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const change = () => setPaused(preference.matches);
    preference.addEventListener('change', change);
    import('./orbit').then(({ mountOrbit }) => {
      if (disposed) return;
      stop = mountOrbit(element, () => motion.current, setReady);
    }).catch(() => {
      // The still image also covers unavailable WebGL and offline chunk loads.
      if (!disposed) setReady(false);
    });
    return () => {
      disposed = true;
      preference.removeEventListener('change', change);
      stop?.();
    };
  }, []);

  const label = paused ? 'Play orbital animation' : 'Pause orbital animation';
  return (
    <div className="orbital-hero">
      <canvas ref={canvas} aria-hidden="true" />
      {!ready && <img src="/orbit-preview.png" alt="" />}
      {ready && (
        <button type="button" className="orbit-toggle" aria-label={label} title={label}
          onClick={() => setPaused(value => !value)}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d={paused ? 'M4 2L14 8 4 14Z' : 'M4 2H7V14H4ZM9 2H12V14H9Z'} />
          </svg>
        </button>
      )}
    </div>
  );
}
