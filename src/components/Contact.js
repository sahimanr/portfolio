import React from 'react';
import { profile } from '../data/portfolioData';

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Contact</span>
          <h2 className="section-title">Let&apos;s connect</h2>
          <p className="section-subtitle">
            Have a project idea, question, or opportunity? Reach out directly.
          </p>
        </div>

        <div className="contact-info-card">
          <h3>Reach out directly</h3>
          <p>
            You can email me or visit my profiles below. Update these links in{' '}
            <code>src/data/portfolioData.js</code>.
          </p>

          <div className="contact-links">
            <a href={`mailto:${profile.email}`} className="contact-link-item">
              <span>Email</span>
              <span className="contact-link-meta">{profile.email}</span>
            </a>

            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="contact-link-item"
            >
              <span>GitHub</span>
              <span className="contact-link-meta">↗</span>
            </a>

            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="contact-link-item"
            >
              <span>LinkedIn</span>
              <span className="contact-link-meta">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
