import { motion } from 'framer-motion';
import { TIMELINE } from '../data/portfolioData';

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
            <h3>How I approach software</h3>
            <div className="about-prose">
              <p>
                I’m a computer science student at Lovely Professional University, graduating in 2027. I like building software that people can use together.
              </p>
              <p>
                In CodeArena, that meant keeping a shared editor in sync while two people wrote code at the same time. In LocalShop, it meant making sure two buyers couldn’t both check out with the last item in stock.
              </p>
              <p>
                I also contribute to open source. For Skillpick, I built a playground where developers can try a search and see why a particular AI skill fits their task.
              </p>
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
