import { motion } from 'framer-motion';
import { FAV_TOOLS, PROFILE, TIMELINE } from '../data/portfolioData';

export default function AboutSection() {
  return (
    <section id="about" className="section-band section-band--tinted">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="mono-label">01 / About Me</span>
          <h2 className="section-title">
            Ashwani <span className="serif-italic">Kumar</span>
          </h2>
        </motion.div>

        <div className="about-split">
          <motion.div
            className="about-lead-card"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="about-prose">
              <p>
                I am pursuing a B.Tech in Computer Science and Engineering at Lovely Professional University (2023 to 2027), focusing on full-stack web architecture, real-time collaborative systems, and native Android development in Kotlin.
              </p>
              <p>
                My recent builds tackle stateful engineering challenges: conflict-free CRDT editing workflows, isolated Docker code-execution workers, and production-style commerce flows with Firebase and Stripe.
              </p>
            </div>

            <div>
              <span className="mono-label" style={{ display: 'block', marginBottom: 10 }}>
                Favorite Tools
              </span>
              <div className="fav-tools-wrap">
                {FAV_TOOLS.map((tool) => (
                  <span className="tech-tag" key={tool}>{tool}</span>
                ))}
              </div>
            </div>

            <div className="action-row">
              <a
                className="btn btn-primary btn-sm"
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Read Full Resume (PDF)
              </a>
              <a
                className="btn btn-outline btn-sm"
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub Profile
              </a>
            </div>
          </motion.div>

          <motion.div
            className="resume-rows"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            {TIMELINE.map((item) => (
              <div className="resume-block" key={item.title}>
                <div className="resume-block-top">
                  <h3>{item.title}</h3>
                  <span className="mono-label">{item.date}</span>
                </div>
                <div className="resume-sub">{item.subtitle}</div>
                <p className="resume-desc">{item.description}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
