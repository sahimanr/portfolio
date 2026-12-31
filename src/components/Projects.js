import React from 'react';
import { projectsData } from '../data/portfolioData';
import { ArrowUpRightIcon } from './Icons';

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Projects</span>
          <h2 className="section-title">Selected work</h2>
          <p className="section-subtitle">
            Practical applications combining Python, machine learning, and clean
            web interfaces.
          </p>
        </div>

        <div className="timeline">
          {projectsData.map((project, index) => (
            <div key={project.id} className="timeline-item">
              <div className="timeline-marker-col" aria-hidden="true">
                <div className="timeline-node">
                  {String(index + 1).padStart(2, '0')}
                </div>
                {index < projectsData.length - 1 && (
                  <div className="timeline-line" />
                )}
              </div>

              <article className="timeline-card project-card">
                <div className="project-card-top">
                  <div>
                    <h3 className="project-title">{project.title}</h3>
                    <div className="project-type">{project.type}</div>
                  </div>

                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-outline-accent btn-sm project-cta"
                  >
                    <span>To project</span>
                    <ArrowUpRightIcon width={15} height={15} />
                  </a>
                </div>

                <p className="project-summary">{project.summary}</p>

                <div className="tag-list">
                  {project.tags.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
