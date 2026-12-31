import React, { useState } from 'react';
import { profile } from '../data/portfolioData';
import {
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  GithubIcon,
  LinkedinIcon,
  MailIcon,
} from './Icons';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(profile.email).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="contact-wrapper">
          <div className="section-header contact-header">
            <span className="section-eyebrow">Contact</span>
            <h2 className="section-title">Let&apos;s connect</h2>
            <p className="section-subtitle">
              Have a project idea, question, or opportunity? Reach out directly.
            </p>
          </div>

          <div className="contact-info-card">
            <div className="contact-card-accent" aria-hidden="true" />
            <h3>Reach out directly</h3>
            <p>
              You can email me or visit my profiles below. Always happy to chat
              about AI/ML, data science, or web projects.
            </p>

            <div className="contact-links">
              <div className="contact-row">
                <a href={`mailto:${profile.email}`} className="contact-link-item">
                  <span className="contact-link-left">
                    <span className="contact-icon-chip">
                      <MailIcon width={17} height={17} />
                    </span>
                    <span className="contact-link-label">Email</span>
                  </span>
                  <span className="contact-link-meta">{profile.email}</span>
                </a>
                <button
                  type="button"
                  className={`copy-btn${copied ? ' copied' : ''}`}
                  onClick={handleCopy}
                  aria-label="Copy email address"
                  title={copied ? 'Copied!' : 'Copy email'}
                >
                  {copied ? (
                    <CheckIcon width={16} height={16} />
                  ) : (
                    <CopyIcon width={16} height={16} />
                  )}
                </button>
              </div>

              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="contact-link-item"
              >
                <span className="contact-link-left">
                  <span className="contact-icon-chip">
                    <GithubIcon width={17} height={17} />
                  </span>
                  <span className="contact-link-label">GitHub</span>
                </span>
                <span className="contact-link-meta">
                  <ArrowUpRightIcon width={16} height={16} />
                </span>
              </a>

              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="contact-link-item"
              >
                <span className="contact-link-left">
                  <span className="contact-icon-chip">
                    <LinkedinIcon width={17} height={17} />
                  </span>
                  <span className="contact-link-label">LinkedIn</span>
                </span>
                <span className="contact-link-meta">
                  <ArrowUpRightIcon width={16} height={16} />
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
