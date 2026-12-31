import { useEffect, useRef, useState } from 'react';

export default function DeskHero() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);

  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const change = () => {
      setReady(false);
      setReducedMotion(preference.matches);
    };
    preference.addEventListener('change', change);
    return () => preference.removeEventListener('change', change);
  }, []);

  useEffect(() => {
    const element = canvas.current;
    if (!element) return;
    let disposed = false;
    let stop: (() => void) | undefined;
    import('./desk').then(({ mountDesk }) => {
      if (!disposed) stop = mountDesk(element, setReady);
    }).catch(() => {
      // Leave the static render visible if the WebGL bundle fails to load.
      if (!disposed) setReady(false);
    });
    return () => {
      disposed = true;
      stop?.();
    };
  }, [reducedMotion]);

  return (
    <div className="desk-hero" aria-hidden="true">
      {!reducedMotion && <canvas ref={canvas} />}
      {!ready && <img src="/desk.webp" alt="" />}
    </div>
  );
}
