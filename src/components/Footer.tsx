import { PROFILE } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <p className="footer-copy">
            {PROFILE.name} &middot; 2026 &middot; {PROFILE.location} ({PROFILE.timezone})
          </p>
        </div>
        <div className="footer-links">
          <a className="footer-platform-link" href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer">
            <span>GitHub</span>
            <span className="corner-tri" aria-hidden="true" />
          </a>
          <a className="footer-platform-link" href={PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer">
            <span>LinkedIn</span>
            <span className="corner-tri" aria-hidden="true" />
          </a>
          <a className="footer-platform-link" href={PROFILE.xUrl} target="_blank" rel="noopener noreferrer">
            <span>X</span>
            <span className="corner-tri" aria-hidden="true" />
          </a>
          <a className="footer-platform-link" href={PROFILE.leetcodeUrl} target="_blank" rel="noopener noreferrer">
            <span>LeetCode</span>
            <span className="corner-tri" aria-hidden="true" />
          </a>
          <button className="btn btn-ghost btn-sm" type="button" onClick={scrollToTop}>
            Back to Top
          </button>
        </div>
      </div>
    </footer>
  );
}
