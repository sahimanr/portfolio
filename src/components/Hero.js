import React from 'react';
import { profile } from '../data/portfolioData';

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container">
        <div className="hero-badge">
          <span className="status-dot" aria-hidden="true" />
          <span>{profile.availability}</span>
        </div>

        <h1 className="hero-title">
          Hi, I&apos;m {profile.name}. {profile.headlinePrefix}
          <span className="hero-highlight">{profile.headlineAccent}</span>
        </h1>

        <p className="hero-description">{profile.description}</p>

        <div className="hero-actions">
          <a href="#projects" className="btn btn-primary">
            View Projects
          </a>
          <a href="#contact" className="btn btn-secondary">
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  );
}
