import React from 'react';
import { profile, projectsData, skillsData } from '../data/portfolioData';
import { ArrowUpRightIcon, GithubIcon, LinkedinIcon, MailIcon } from './Icons';

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="status-dot" aria-hidden="true" />
            <span>{profile.availability}</span>
          </div>

          <h1 className="hero-title">
            Hi, I&apos;m {profile.name}.{' '}
            {profile.headlinePrefix}
            <span className="hero-highlight">{profile.headlineAccent}</span>
          </h1>

          <p className="hero-description">{profile.description}</p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              <span>View Projects</span>
              <ArrowUpRightIcon width={16} height={16} />
            </a>
            <a href="#contact" className="btn btn-secondary">
              Get in Touch
            </a>
          </div>

          <div className="hero-socials" aria-label="Social links">
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="social-pill"
              aria-label="GitHub profile"
            >
              <GithubIcon width={17} height={17} />
              <span>GitHub</span>
            </a>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="social-pill"
              aria-label="LinkedIn profile"
            >
              <LinkedinIcon width={17} height={17} />
              <span>LinkedIn</span>
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="social-pill"
              aria-label="Send email"
            >
              <MailIcon width={17} height={17} />
              <span>Email</span>
            </a>
          </div>
        </div>

        <div className="hero-visual" aria-hidden="true">
          <div className="code-card">
            <div className="code-card-header">
              <div className="window-dots">
                <span className="dot dot-purple" />
                <span className="dot dot-mid" />
                <span className="dot dot-dim" />
              </div>
              <span className="code-filename">profile.js</span>
            </div>
            <pre className="code-body">
              <code>
                <span className="tok-keyword">const</span>{' '}
                <span className="tok-var">developer</span>{' '}
                <span className="tok-op">=</span> {'{\n'}
                {'  '}
                <span className="tok-key">name</span>:{' '}
                <span className="tok-str">&apos;{profile.name}&apos;</span>,{'\n'}
                {'  '}
                <span className="tok-key">brand</span>:{' '}
                <span className="tok-str">&apos;{profile.brand}&apos;</span>,{'\n'}
                {'  '}
                <span className="tok-key">focus</span>: [
                <span className="tok-str">&apos;Web Dev&apos;</span>,{' '}
                <span className="tok-str">&apos;AI / ML&apos;</span>],{'\n'}
                {'  '}
                <span className="tok-key">skills</span>:{' '}
                <span className="tok-num">{skillsData.length}</span>,{'\n'}
                {'  '}
                <span className="tok-key">projects</span>:{' '}
                <span className="tok-num">{projectsData.length}</span>,{'\n'}
                {'  '}
                <span className="tok-key">openToWork</span>:{' '}
                <span className="tok-bool">true</span>,{'\n'}
                {'}'};
              </code>
            </pre>
            <div className="code-card-footer">
              <span className="code-status-dot" />
              <span>Single-page React Portfolio</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
