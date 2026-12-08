import { motion } from 'framer-motion';
import { FAV_TOOLS, LEETCODE_PROFILE, PROFILE, TIMELINE } from '../data/portfolioData';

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
              <a
                className="btn btn-outline btn-sm"
                href={PROFILE.leetcodeUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                LeetCode Profile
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
            <div className="resume-block leetcode-card">
              <div className="resume-block-top">
                <h3>LeetCode · @{LEETCODE_PROFILE.handle}</h3>
                <span className="mono-label">{LEETCODE_PROFILE.totalSolved} Solved</span>
              </div>
              <div className="resume-sub">
                {LEETCODE_PROFILE.highlightBadge} · {LEETCODE_PROFILE.primaryLanguage}
              </div>
              <p className="resume-desc">
                Consistent daily algorithmic practice across data structures, dynamic programming, graphs, and SQL ({LEETCODE_PROFILE.activeDays} active days · {LEETCODE_PROFILE.maxStreak}-day max streak · Global Rank {LEETCODE_PROFILE.ranking}).
              </p>
              <div className="leetcode-stats-row" aria-label="LeetCode solved breakdown">
                <div className="leetcode-stat-pill leetcode-stat-pill--easy">
                  <span className="leetcode-stat-label">Easy</span>
                  <span className="leetcode-stat-val">{LEETCODE_PROFILE.easySolved}</span>
                </div>
                <div className="leetcode-stat-pill leetcode-stat-pill--medium">
                  <span className="leetcode-stat-label">Medium</span>
                  <span className="leetcode-stat-val">{LEETCODE_PROFILE.mediumSolved}</span>
                </div>
                <div className="leetcode-stat-pill leetcode-stat-pill--hard">
                  <span className="leetcode-stat-label">Hard</span>
                  <span className="leetcode-stat-val">{LEETCODE_PROFILE.hardSolved}</span>
                </div>
              </div>
              <div className="leetcode-card-footer">
                <a
                  className="cert-action leetcode-link"
                  href={LEETCODE_PROFILE.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View LeetCode Profile &rarr;
                </a>
              </div>
            </div>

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
