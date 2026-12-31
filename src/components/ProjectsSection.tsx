import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import type { ProjectCategory, ProjectItem } from '../types/portfolio';
import { ArrowUpRightIcon, CloseIcon, GithubIcon, LayersIcon } from './Icons';

interface ProjectsSectionProps {
  projects: ProjectItem[];
}

const CATEGORIES: ProjectCategory[] = ['All', 'Full-Stack', 'Backend & Infra', 'Frontend & DX'];

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  useEffect(() => {
    if (!activeProject) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveProject(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeProject]);

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">Projects</span>
          <h2 className="section-title">Things I&apos;ve built &amp; shipped</h2>
          <p className="section-subtitle">
            Capstone teamwork, group builds, and solo Python projects—showing both how they work and the specific parts I built.
          </p>
        </div>

        <div className="filter-row" role="tablist" aria-label="Filter projects by domain">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category}
              className={`filter-chip ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <article key={project.id} className="project-card">
              <div>
                <div className="project-meta">
                  <span className="project-category">{project.category}</span>
                  <span className="project-year">{project.year}</span>
                </div>

                <h3 className="project-title">{project.title}</h3>
                <p className="project-tagline">{project.tagline}</p>
                <p className="project-summary">{project.summary}</p>

                <div className="contribution-box">
                  <span className="contribution-label">My contribution</span>
                  <span className="contribution-text">{project.myContribution}</span>
                </div>

                <div className="project-impact">
                  <span>{project.impact}</span>
                </div>

                <div className="tag-list" aria-label="Technologies used">
                  {project.stack.map((tech) => (
                    <span key={tech} className="tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="project-footer">
                <button
                  type="button"
                  className="text-link text-link-accent"
                  onClick={() => setActiveProject(project)}
                >
                  <LayersIcon />
                  <span>How it was built</span>
                </button>

                <div className="project-links">
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-link"
                    >
                      <GithubIcon />
                      <span>Source</span>
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-link"
                    >
                      <span>Live</span>
                      <ArrowUpRightIcon />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {activeProject &&
        createPortal(
          <div
            className="modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            onClick={() => setActiveProject(null)}
          >
            <div className="modal-card" onClick={(event) => event.stopPropagation()}>
              <div className="modal-header">
                <div>
                  <span className="project-category">{activeProject.category}</span>
                  <h3 id="project-modal-title" className="project-title" style={{ marginTop: 10 }}>
                    {activeProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close project notes"
                >
                  <CloseIcon />
                </button>
              </div>

              <p className="project-summary">{activeProject.summary}</p>

              <div className="contribution-box" style={{ marginBottom: 16 }}>
                <span className="contribution-label">My contribution</span>
                <span className="contribution-text">{activeProject.myContribution}</span>
              </div>

              <h4 style={{ margin: '18px 0 10px', fontSize: '0.95rem' }}>
                Technical Notes &amp; Decisions
              </h4>
              <ul className="modal-list">
                {activeProject.architectureHighlights.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>

              <div className="tag-list">
                {activeProject.stack.map((tech) => (
                  <span key={tech} className="tag">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="project-links">
                {activeProject.repoUrl && (
                  <a
                    href={activeProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary"
                  >
                    <GithubIcon />
                    <span>View Repository</span>
                  </a>
                )}
                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    <span>Open Live Demo</span>
                    <ArrowUpRightIcon />
                  </a>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
