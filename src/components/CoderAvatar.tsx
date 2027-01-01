import { useEffect, useRef, useState, type PointerEvent } from 'react';
import './CoderAvatar.css';

const motionPreference = '(prefers-reduced-motion: reduce)';

function Hoodie() {
  return (
    <g className="coder-jacket">
      {/* The open collar stays behind the hood as the head turns. */}
      <path fill="#030710" d="M16 340l6-10-4-17q13-41 34-84c8-15 29-15 51-29l7-12 143-5 11 15c35 15 42 14 51 36l20 53 11 53Z" />
      <path fill="url(#coder-fabric)" d="M16 340l7-8-5-20 25-62q10-26 17-30l44-19 7-11 15 32-24-11c9 17 34 26 51 39-24 32-35 63-44 90l-18-94-5 74-22-65 1 22-10-15c-1 29 20 48 29 73-28-13-49-31-60-22l15 21q-5 7-23 6Z" />
      <path fill="#0a1120" d="M59 233l30 90-19-83 11 16-11-31Zm47 100-6-68 10 42 23-24-21 57Z" opacity=".46" />
      <path fill="url(#coder-edge)" d="M18 315q9-16 39-10l-24-23 25-49 9 25c-2-28 7-40 32-38l-4-5q5-7 18-4l-2-18-7 8-40 16q-10 4-17 22l-28 69Z" />
      <path fill="url(#coder-fabric)" d="M206 340q10-56 27-78l-2 40q15-58 46-80-31 6-64 22l48-38-13 2 8-20 8 12 36 16 10 12-33 83c15-16 26-32 38-50l18 20-38 20 38-11 13 50h-14l7-31-12-15c-10 7-21 8-31 16 31 0 27 13-3 30h-8l24-21q-20 4-45 21c14-34 43-80 38-109-20 24-47 79-61 109Z" />
      <path fill="url(#coder-edge)" d="M253 184q7 9 0 19l12 2-4 3c21 3 41 13 47 24l25 49c-7-23-16-52-26-61-9-9-33-13-43-22Zm46 117 35-18 1 6c-11 7-22 9-36 12Z" />
      <path fill="#222e49" d="M163 248q16 11 34 0-16 4-34 0Z" />
      <g fill="#95ffca" stroke="#95ffca" strokeLinecap="round">
        <g className="coder-cord coder-cord-left">
          <path d="M155 232q-1 33-2 105" strokeWidth="4.5" />
          <rect x="150" y="322" width="6" height="10" rx="2" />
        </g>
        <g className="coder-cord coder-cord-right">
          <path d="M205 232l-2 82" strokeWidth="4.5" />
          <rect x="200" y="300" width="6" height="9" rx="2" />
        </g>
      </g>
    </g>
  );
}

function Hood() {
  return (
    <g className="coder-nod">
      <g className="coder-look">
        <path fill="url(#coder-fabric)" d="M84 147l43-82q2-5 9-10l38-24q11-7 19-1l33 25q5 3 8 11l12 31 20 44c12 25-33 68-84 103-61-34-106-73-98-97Z" />
        <path fill="#060b17" d="M187 30q11 25 31 66l-19-14 60 47-25-45 8 10-12-32-35-28Z" />
        <path fill="url(#coder-face)" d="M87 148q9-17 50-42c26-17 34-25 56-16q29 13 62 43 12 11 9 24c-5 23-57 66-83 83-40-27-106-63-94-92Z" />
        <path fill="#222e49" d="M93 166l3-9q10 20 39 46l-11-26 31 37 26 23 25-30q41-32 49-57l4 8c-5 26-47 57-77 86-40-24-82-60-89-78Z" />
        <path fill="url(#coder-edge)" d="M124 211C87 179 75 157 87 138l42-77q2-3 7-6l39-25q9-5 17 0l32 23q8 5 11 15l10 28 20 44q9 18-14 43 20-25 12-43l-27-27 22 17-27-50 11 14-12-29q-2-5-8-9l-30-22q-8-6-13-2-12 8-25 26l18-9q-25 18-59 64l56-35c-22 14-76 50-82 68-7 19 15 43 37 65Z" />
        <g className="coder-symbol">
          <ellipse className="coder-glow" cx="181" cy="146" rx="69" ry="52" fill="url(#coder-light)" />
          <g fill="#81ffd2">
            <path className="coder-chevron-left" d="M168 132l-20 12v4l20 12v-7l-13-7 13-7Z" />
            <path className="coder-slash" d="M185 125h6l-12 43h-6Z" />
            <path className="coder-chevron-right" d="M194 132l20 12v4l-20 12v-7l13-7-13-7Z" />
          </g>
        </g>
      </g>
    </g>
  );
}

export default function CoderAvatar() {
  const container = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(() => matchMedia(motionPreference).matches);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const preference = matchMedia(motionPreference);
    const syncMotion = () => setPaused(preference.matches);
    preference.addEventListener('change', syncMotion);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(container.current!);
    return () => {
      observer.disconnect();
      preference.removeEventListener('change', syncMotion);
    };
  }, []);

  function followPointer(event: PointerEvent<SVGSVGElement>) {
    if (paused) return;
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - left) / width - 0.5;
    const y = (event.clientY - top) / height - 0.5;
    event.currentTarget.style.setProperty('--look-x', String(x));
    event.currentTarget.style.setProperty('--look-y', String(y));
  }

  function center(event: PointerEvent<SVGSVGElement>) {
    event.currentTarget.style.removeProperty('--look-x');
    event.currentTarget.style.removeProperty('--look-y');
  }

  const label = paused ? 'Play avatar animation' : 'Pause avatar animation';
  return (
    <div ref={container} className="coder-avatar" data-paused={paused || !visible}>
      <svg viewBox="0 0 360 360" aria-hidden="true" onPointerMove={followPointer}
        onPointerDown={followPointer} onPointerLeave={center} onPointerCancel={center}>
        <defs>
          <linearGradient id="coder-fabric" x2="0.83" y2="1">
            <stop stopColor="#334260" />
            <stop offset="0.55" stopColor="#222c46" />
            <stop offset="1" stopColor="#131b31" />
          </linearGradient>
          <linearGradient id="coder-edge" x2="0.25" y2="1">
            <stop stopColor="#ff7729" />
            <stop offset="0.5" stopColor="#ffa457" />
            <stop offset="1" stopColor="#fb7927" />
          </linearGradient>
          <radialGradient id="coder-face">
            <stop stopColor="#050f15" />
            <stop offset="1" stopColor="#02040a" />
          </radialGradient>
          <radialGradient id="coder-light">
            <stop stopColor="#21ffc0" stopOpacity=".27" />
            <stop offset="1" stopColor="#21ffc0" stopOpacity="0" />
          </radialGradient>
        </defs>
        <Hoodie />
        <Hood />
      </svg>
      <button type="button" className="coder-toggle" onClick={() => setPaused(!paused)}
        aria-label={label} title={label}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          <path d={paused ? 'M4 2L14 8 4 14Z' : 'M4 2H7V14H4ZM9 2H12V14H9Z'} />
        </svg>
      </button>
    </div>
  );
}
