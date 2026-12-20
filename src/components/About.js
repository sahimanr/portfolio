import React from 'react';
import { aboutContent } from '../data/portfolioData';

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">About</span>
          <h2 className="section-title">Code meets data clarity</h2>
        </div>

        <div className="about-grid">
          <div className="about-copy">
            {aboutContent.paragraphs.map((text, index) => (
              <p key={index}>{text}</p>
            ))}
          </div>

          <div className="focus-cards">
            {aboutContent.highlights.map((item) => (
              <article key={item.title} className="focus-card">
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
