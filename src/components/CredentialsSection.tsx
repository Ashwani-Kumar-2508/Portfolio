import { motion } from 'framer-motion';
import { CERTIFICATIONS } from '../data/portfolioData';

export default function CredentialsSection() {
  return (
    <section id="credentials" className="section-band">
      <div className="container">
        <motion.div
          className="section-header section-header--split"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <div>
            <span className="mono-label">04 / Credentials</span>
            <h2 className="section-title">
              Verified <span className="serif-italic">Credentials</span>
            </h2>
          </div>
          <p className="section-subtitle">
            {CERTIFICATIONS.length} high-signal credentials retained across full-stack web engineering, cloud computing, networking, operating systems, and databases.
          </p>
        </motion.div>

        <div className="cert-list">
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.a
              key={cert.title}
              className="cert-bar-link"
              href={cert.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ rotate: -0.6, scale: 1.01 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.26, delay: idx * 0.03, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="cert-info">
                <div className="cert-title">{cert.title}</div>
                <div className="cert-meta">
                  {cert.issuer} · {cert.date} · {cert.focus}
                </div>
              </div>
              <span className="cert-action">View Credential</span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
