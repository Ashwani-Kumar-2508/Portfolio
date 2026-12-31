import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CODEARENA_NODES,
  CODEARENA_PROJECT,
  OTHER_PROJECTS, MORE_PROJECTS, PROFILE,
  type ProjectCategory,
  type ProjectItem
} from '../data/portfolioData';
import CaseStudyModal from './CaseStudyModal';

type FilterValue = 'all' | ProjectCategory;

const FILTER_OPTIONS: { value: FilterValue; label: string }[] = [
  { value: 'all', label: `All (${1 + OTHER_PROJECTS.length + MORE_PROJECTS.length})` },
  { value: 'ai', label: 'AI Tools' },
  { value: 'fullstack', label: 'Full-Stack' },
  { value: 'systems', label: 'Systems & Real-Time' },
  { value: 'web', label: 'Web' }
];

interface WorkSectionProps {
  activeProjectId: string | null;
  onSelectProject: (projectId: string) => void;
  tourTrigger: number;
}

function RocketBeacon({ active }: { active: boolean }) {
  if (!active) return null;
  return (
    <motion.span
      layoutId="rocketBeacon"
      className="rocket-beacon"
      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
    >
      <svg width="15" height="15" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path d="M24 5C18.5 11 16 18 16 26H32C32 18 29.5 11 24 5Z" fill="#091321" stroke="#091321" strokeWidth="2" />
        <path d="M16 23L10 29L16 29V23Z" fill="#091321" />
        <path d="M32 23L38 29L32 29V23Z" fill="#091321" />
      </svg>
      <span>AK-01 Here</span>
    </motion.span>
  );
}

export default function WorkSection({
  activeProjectId,
  onSelectProject,
  tourTrigger
}: WorkSectionProps) {
  const [filter, setFilter] = useState<FilterValue>('all');
  const [selectedNodeId, setSelectedNodeId] = useState<string>(CODEARENA_NODES[0].id);
  const [modalProject, setModalProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (tourTrigger > 0) {
      setFilter('all');
    }
  }, [tourTrigger]);

  const showFlagship = filter === 'all' || filter === 'fullstack' || filter === 'systems';
  const visibleOthers = OTHER_PROJECTS.filter(
    (p) => filter === 'all' || p.categories.includes(filter)
  );
  const more = MORE_PROJECTS.filter(p => filter === 'all' || p.category === filter);
  const visibleCount = more.length + (showFlagship ? 1 : 0) + visibleOthers.length;

  const activeNode = CODEARENA_NODES.find((n) => n.id === selectedNodeId) ?? CODEARENA_NODES[0];

  return (
    <section id="work" className="section-band">
      <div className="container">
        <motion.div
          className="section-header section-header--split"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <div>
            <span className="mono-label">03 / Portfolio</span>
            <h2 className="section-title">
              Selected <span className="serif-italic">Work.</span>
            </h2>
          </div>
          <p className="section-subtitle">
            Explore the design decisions behind my projects, try a live app or browse the source code.
          </p>
        </motion.div>

        <div className="filter-bar" role="group" aria-label="Filter projects by category">
          {FILTER_OPTIONS.map((option) => {
            const selected = filter === option.value;
            return (
              <button
                key={option.value}
                className="filter-tab"
                type="button"
                aria-pressed={selected}
                onClick={() => setFilter(option.value)}
              >
                {selected && (
                  <motion.span
                    layoutId="projectFilterPill"
                    className="filter-tab-bg"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  />
                )}
                <span className="filter-tab-label">{option.label}</span>
              </button>
            );
          })}
        </div>

        <p className="projects-status" aria-live="polite">
          Showing {visibleCount} project{visibleCount === 1 ? '' : 's'}
        </p>

        <div className="work-stack">
          {showFlagship && (
            <motion.article
              id="project-codearena"
              className={`work-row-card ${activeProjectId === 'codearena' ? 'is-guided' : ''}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="work-row-body">
                <div className="work-row-top">
                  <span className="mono-label">
                    {CODEARENA_PROJECT.index} · {CODEARENA_PROJECT.date}
                  </span>
                  <RocketBeacon active={activeProjectId === 'codearena'} />
                </div>
                <h3 className="work-row-title">{CODEARENA_PROJECT.title}</h3>
                <p className="work-row-desc">{CODEARENA_PROJECT.description}</p>
                <div className="tag-row">
                  {CODEARENA_PROJECT.tags.map((tag) => (
                    <span className="tech-tag" key={tag}>{tag}</span>
                  ))}
                </div>
                <div className="action-row">
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => setModalProject(CODEARENA_PROJECT)}
                  >
                    Inspect Case Study
                  </button>
                  <a
                    className="btn btn-outline btn-sm"
                    href={CODEARENA_PROJECT.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub Source
                  </a>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => onSelectProject('codearena')}
                  >
                    Brief with AK-01
                  </button>
                </div>
              </div>

              <div className="work-preview-pane" aria-label="CodeArena interactive architecture diagram">
                <div className="arch-header">
                  <span className="mono-label">Interactive Architecture</span>
                  <span className="arch-hint">Select a layer to inspect</span>
                </div>
                <div className="arch-nodes">
                  {CODEARENA_NODES.map((node) => {
                    const pressed = node.id === activeNode.id;
                    return (
                      <motion.button
                        key={node.id}
                        className="arch-node"
                        type="button"
                        aria-pressed={pressed}
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.99 }}
                        onClick={() => setSelectedNodeId(node.id)}
                      >
                        <span className="arch-node-title">{node.step}</span>
                        <span className="arch-node-proto">{node.title}</span>
                      </motion.button>
                    );
                  })}
                </div>
                <div className="arch-detail" aria-live="polite">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeNode.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="arch-detail-title">{activeNode.detailTitle}</div>
                      <p className="arch-detail-copy">{activeNode.detailCopy}</p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </motion.article>
          )}

          {visibleOthers.map((project) => {
            const guided = activeProjectId === project.id;
            return (
              <motion.article
                key={project.id}
                id={`project-${project.id}`}
                className={`work-row-card ${guided ? 'is-guided' : ''}`}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="work-row-body">
                  <div className="work-row-top">
                    <span className="mono-label">
                      {project.index} · {project.date}
                    </span>
                    <RocketBeacon active={guided} />
                  </div>
                  <h3 className="work-row-title">{project.title}</h3>
                  <p className="work-row-desc">{project.description}</p>
                  <div className="tag-row">
                    {project.tags.map((tag) => (
                      <span className="tech-tag" key={tag}>{tag}</span>
                    ))}
                  </div>
                  <div className="action-row">
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => setModalProject(project)}
                    >
                      Inspect Case Study
                    </button>
                    {project.liveUrl && (
                      <a
                        className="btn btn-outline btn-sm"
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
                      GitHub Source
                    </a>
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={() => onSelectProject(project.id)}
                    >
                      Brief with AK-01
                    </button>
                  </div>
                </div>

                <motion.div
                  className="project-mockup-card"
                  whileHover={{ y: -3, rotate: -0.4 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 24 }}
                >
                  <div className="arch-header">
                    <span className="mono-label">Engineering Highlights</span>
                    <span className="arch-hint">{project.role}</span>
                  </div>
                  <ul className="mockup-list">
                    {project.solution.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </motion.div>
              </motion.article>
            );
          })}
          {more.map(project => (
            <article className="compact-project" key={project.repo}>
              <div><h3>{project.title}</h3><p>{project.summary}</p></div>
              <div>
                {project.site && <a href={project.site} target="_blank" rel="noreferrer">Visit site ↗</a>}
                <a href={`${PROFILE.githubUrl}/${project.repo}`} target="_blank" rel="noreferrer" aria-label={`${project.title} on GitHub`}>GitHub ↗</a>
              </div>
            </article>
          ))}
        </div>
      </div>

      <CaseStudyModal project={modalProject} onClose={() => setModalProject(null)} />
    </section>
  );
}
