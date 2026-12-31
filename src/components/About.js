import React from 'react';
import { aboutContent } from '../data/portfolioData';
import PixelMascot from './PixelMascot';
import { ChartIcon, CodeIcon, DatabaseIcon } from './Icons';

const HIGHLIGHT_ICONS = [CodeIcon, ChartIcon, DatabaseIcon];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="about-hero-row">
          <div className="about-text-col">
            <span className="section-eyebrow">About</span>
            <h2 className="section-title">Code meets data clarity</h2>

            <div className="about-paragraphs">
              {aboutContent.paragraphs.map((text, index) => (
                <p key={index}>{text}</p>
              ))}
            </div>
          </div>

          <div className="about-art-col">
            <PixelMascot />
          </div>
        </div>

        <div className="focus-grid">
          {aboutContent.highlights.map((item, idx) => {
            const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
            return (
              <article key={item.title} className="focus-card">
                <div className="focus-icon-box">
                  <Icon width={19} height={19} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
