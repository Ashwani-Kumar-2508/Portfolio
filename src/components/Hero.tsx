import { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { OTHER_PROJECTS, KINETIC_TOPICS, PROFILE } from '../data/portfolioData';

interface HeroProps {
  onStartTour: () => void;
}

function getISTTime(): string {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'Asia/Kolkata',
      hour12: false
    }).format(new Date());
  } catch {
    return 'IST';
  }
}

export default function Hero({ onStartTour }: HeroProps) {
  const { scrollY } = useScroll();
  const ribbonX = useTransform(scrollY, [0, 1400], [0, -320]);
  const [localTime, setLocalTime] = useState<string>(() => getISTTime());

  useEffect(() => {
    const id = window.setInterval(() => setLocalTime(getISTTime()), 30000);
    return () => window.clearInterval(id);
  }, []);

  const shop = OTHER_PROJECTS.find(project => project.id === 'local-market')!;

  return (
    <>
      <section id="home" className="hero-section">
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="status-row">
              <span className="status-dot" aria-hidden="true" />
              <span>{PROFILE.location} · {localTime} IST</span>
            </div>

            <h1 className="hero-title">
              Ashwani <span className="serif-italic">Kumar</span>
            </h1>

            <p className="hero-subline">
              {PROFILE.role}
            </p>

            <p className="hero-lead">
              I build collaborative coding platforms, Android apps and tools that help developers find the right AI skills. I’m open to internships and 2027 developer roles.
            </p>

            <div className="hero-ctas">
              <a href="#work" className="btn btn-primary">View projects ↓</a>
              <button type="button" className="btn btn-outline" onClick={onStartTour}>
                Guided tour
              </button>
            </div>

            <div className="hero-socials">
              <a className="social-link" href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
                <span>GitHub</span>
              </a>
              <a className="social-link" href={PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
                <span>LinkedIn</span>
              </a>
              <a className="social-link" href={PROFILE.xUrl} target="_blank" rel="noopener noreferrer">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
                <span>X</span>
              </a>
              <a className="social-link" href={PROFILE.leetcodeUrl} target="_blank" rel="noopener noreferrer">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
                </svg>
                <span>LeetCode</span>
              </a>
            </div>
          </div>

          <a className="spotlight" href={shop.liveUrl} target="_blank" rel="noopener noreferrer">
            <div className="scene">
              <span>Featured project</span><span>● Live</span>
              <svg viewBox="0 0 480 330" aria-hidden="true">
                <circle cx="240" cy="166" r="133" fill="#d7f8f2"/>
                <g stroke="#0d263d" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
                  <ellipse cx="245" cy="291" rx="179" ry="11" fill="#0d263d"/>
                  <path d="M117 110H370V287H117Z" fill="#31688b"/>
                  <path d="M107 110H350V287H107Z" fill="#f3f8ff"/>
                  <path d="M125 165H245V259H125ZM264 165H331V286H264Z" fill="#263438"/>
                  <path d="M142 231L188 185M163 235L210 188M283 218L312 189" stroke="#506062" strokeWidth="8"/>
                  <path d="M118 253H252V265H118ZM120 67H357V94H120Z" fill="#54adcb"/>
                  <path d="M111 57H365V70H111Z" fill="#f3f8ff"/>
                  {Array.from({length:9}, (_, i) => (
                    <path key={i} transform={`translate(${85+i*34} 0)`}
                      d={`M0 125 L${35-i*8} 89 h26 L34 125 v8 a17 17 0 0 1 -34 0Z`}
                      fill={i%2 ? '#f3f8ff' : '#197e99'}/>
                  ))}
                  <path d="M85 125H391M185 166V252M276 230V242" />
                  <path d="M300 174l-22 26h43Z" fill="none"/>
                  <rect x="273" y="195" width="51" height="22" rx="4" fill="#ffd98e"/>
                  <text x="299" y="211" textAnchor="middle" stroke="none" fontSize="14" fontWeight="bold">OPEN</text>
                  {[84,382].map(x => <g key={x} transform={`translate(${x} 0)`}>
                    <path d="M0 256Q-46 244 -32 217Q-15 205 -10 235Q-23 185 1 185Q19 185 9 229Q33 193 35 224Q39 246 0 256Z" fill="#279978"/>
                    <path d="M-23 251H23L17 289H-17Z" fill="#78b8e6"/>
                  </g>)}
                  <path d="M55 84h20m-10 -10v20M402 54h26m-13 -13v26M418 162h14m-7 -7v14"/>
                </g>
              </svg>
            </div>
            <div className="spot-caption"><div><h2>LocalShop</h2><p>Neighborhood marketplace</p></div><strong>Visit site ↗</strong></div>
          </a>
        </div>
      </section>

      <div className="kinetic-ribbon" aria-hidden="true">
        <motion.div className="kinetic-track" style={{ x: ribbonX }}>
          {[...KINETIC_TOPICS, ...KINETIC_TOPICS.slice(0, 4)].map((topic, idx) => (
            <span className="kinetic-item" key={`${topic}-${idx}`}>
              {topic}
              <span className="kinetic-sep" />
            </span>
          ))}
        </motion.div>
      </div>
    </>
  );
}
