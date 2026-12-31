import React from 'react';
import { skillsData } from '../data/portfolioData';
import { CodeIcon, LayersIcon, SparkleIcon } from './Icons';

const CATEGORY_META = {
  Web: {
    icon: CodeIcon,
    subtitle: 'Interfaces & backend routing',
  },
  'Data & ML': {
    icon: SparkleIcon,
    subtitle: 'Analysis, visualization & modeling',
  },
};

export default function Skills() {
  const groupedSkills = skillsData.reduce((acc, skill) => {
    const key = skill.category || 'Other';
    if (!acc[key]) {
      acc[key] = [];
    }
    acc[key].push(skill);
    return acc;
  }, {});

  const categories = Object.entries(groupedSkills);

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

        <div className="skills-categories-grid">
          {categories.map(([category, items]) => {
            const meta = CATEGORY_META[category] || {
              icon: LayersIcon,
              subtitle: 'Core stack & tooling',
            };
            const Icon = meta.icon;

            return (
              <article key={category} className="skill-group-card">
                <div className="skill-group-head">
                  <div className="skill-group-title-wrap">
                    <span className="skill-group-icon">
                      <Icon width={18} height={18} />
                    </span>
                    <div>
                      <h3 className="skill-group-title">{category}</h3>
                      <p className="skill-group-sub">{meta.subtitle}</p>
                    </div>
                  </div>
                  <span className="skill-count">
                    {String(items.length).padStart(2, '0')}
                  </span>
                </div>

                <div className="skill-pill-wrap">
                  {items.map((skill) => (
                    <span key={skill.name} className="skill-pill">
                      {skill.name}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
