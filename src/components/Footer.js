import React from 'react';
import { profile } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <span>
          &copy; {new Date().getFullYear()} {profile.brand}. Built with React.
        </span>
        <a href="#top" className="nav-link">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
