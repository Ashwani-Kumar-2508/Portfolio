import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { ProjectItem } from '../data/portfolioData';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;
    closeBtnRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="modal-backdrop"
          role="presentation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            className="case-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="caseModalTitle"
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="case-modal-header">
              <div>
                <span className="mono-label">{project.index}</span>
                <h3 id="caseModalTitle" className="work-row-title" style={{ marginTop: 6 }}>
                  {project.title}
                </h3>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                className="btn btn-outline btn-sm"
                onClick={onClose}
              >
                Close
              </button>
            </div>

            <div className="case-meta-bar">
              <div>
                <span className="case-meta-label">Role</span>
                <span className="case-meta-val">{project.role}</span>
              </div>
              <div>
                <span className="case-meta-label">Timeline</span>
                <span className="case-meta-val">{project.date}</span>
              </div>
              <div>
                <span className="case-meta-label">Category</span>
                <span className="case-meta-val">{project.label}</span>
              </div>
            </div>

            <div>
              <span className="mono-label" style={{ display: 'block', marginBottom: 6 }}>
                Engineering Challenge
              </span>
              <p className="work-row-desc">{project.challenge}</p>
            </div>

            <div>
              <span className="mono-label" style={{ display: 'block', marginBottom: 8 }}>
                Architecture &amp; Solution
              </span>
              <ul className="mockup-list">
                {project.solution.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ul>
            </div>

            <div className="tag-row">
              {project.tags.map((tag) => (
                <span className="tech-tag" key={tag}>{tag}</span>
              ))}
            </div>

            <div className="action-row">
              {project.liveUrl && (
                <a
                  className="btn btn-primary btn-sm"
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open Live Site
                </a>
              )}
              <a
                className="btn btn-outline btn-sm"
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                View Source on GitHub
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
