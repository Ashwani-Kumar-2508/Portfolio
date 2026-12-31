import { motion } from 'framer-motion';
import { EXPERTISE_CARDS } from '../data/portfolioData';

function renderCardIcon(id: string) {
  switch (id) {
    case 'fullstack-web':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <rect x="3" y="4" width="18" height="14" rx="2" />
          <line x1="3" y1="9" x2="21" y2="9" />
          <line x1="9" y1="20" x2="15" y2="20" />
        </svg>
      );
    case 'realtime-crdt':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <circle cx="6" cy="12" r="3" />
          <circle cx="18" cy="6" r="3" />
          <circle cx="18" cy="18" r="3" />
          <line x1="8.7" y1="10.7" x2="15.3" y2="7.3" />
          <line x1="8.7" y1="13.3" x2="15.3" y2="16.7" />
        </svg>
      );
    case 'backend-infra':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <rect x="4" y="4" width="16" height="6" rx="1.5" />
          <rect x="4" y="14" width="16" height="6" rx="1.5" />
          <circle cx="8" cy="7" r="1" fill="currentColor" />
          <circle cx="8" cy="17" r="1" fill="currentColor" />
        </svg>
      );
    case 'ai-tools':
    case 'testing':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" aria-hidden="true">
          {id === 'ai-tools' ? (
            <path d="M10 3L12.5 10L20 13L12.5 16L10 23L7.5 16L1 13L7.5 10ZM19 1V8M15.5 4.5H22.5" />
          ) : (
            <path d="M12 2L21 6V12Q21 18 12 22Q3 18 3 12V6ZM7 12L11 16L17 9" />
          )}
        </svg>
      );
    default:
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <rect x="7" y="2" width="10" height="20" rx="2" />
          <line x1="11" y1="18" x2="13" y2="18" />
        </svg>
      );
  }
}

export default function StackSection() {
  return (
    <section id="expertise" className="section-band section-band--tinted">
      <div className="container">
        <motion.div
          className="section-header section-header--split"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <div>
            <span className="mono-label">02 / Capabilities</span>
            <h2 className="section-title">
              Technical <span className="serif-italic">Expertise</span>
            </h2>
          </div>
          <p className="section-subtitle">
            From shared code editors to local AI search, here’s how I build and test software.
          </p>
        </motion.div>

        <div className="expertise-grid">
          {EXPERTISE_CARDS.map((card, idx) => (
            <motion.article
              key={card.id}
              className="expertise-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -3 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.4, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="expertise-card-top">
                <span className="expertise-icon">{renderCardIcon(card.id)}</span>
                <span className="mono-label">{card.number}</span>
              </div>
              <h3>{card.title}</h3>
              <p className="expertise-summary">{card.summary}</p>
              <div className="tag-row" style={{ marginTop: 'auto' }}>
                {card.tools.map((tool) => (
                  <span className="tech-tag" key={tool}>{tool}</span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
