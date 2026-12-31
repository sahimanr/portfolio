import React from 'react';
import { profile } from '../data/portfolioData';
import { ArrowUpIcon } from './Icons';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-left">
          <span className="footer-brand">{profile.brand}</span>
          <span className="footer-copy">
            &copy; {new Date().getFullYear()} Built with React.
          </span>
        </div>
        <a href="#top" className="back-to-top">
          <span>Back to top</span>
          <ArrowUpIcon width={14} height={14} />
        </a>
      </div>
    </footer>
  );
}
