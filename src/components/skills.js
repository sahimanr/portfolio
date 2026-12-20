import React from 'react';
import { skillsData } from '../data/portfolioData';

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Skills</span>
          <h2 className="section-title">Tools &amp; technologies</h2>
          <p className="section-subtitle">
            Core languages, frameworks, and libraries I use across web
            development and data workflows.
          </p>
        </div>

        <div className="skills-grid">
          {skillsData.map((skill) => (
            <div key={skill.name} className="skill-card">
              <span className="skill-name">{skill.name}</span>
              <span className="skill-category">{skill.category}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
