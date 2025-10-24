import React, { useState } from 'react';
import './Header.css';

const Header = () => {
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  const toggleMobileNav = () => {
    setIsMobileNavOpen(!isMobileNavOpen);
  };

  return (
    <header className="header">
      <div className="header-container">
        <a href="index.html" className="logo">
          <img src="/assets/img/ASTRO HITAM.png" alt="ASTRO DIGITAL SOLUTION Logo" className="logo-img" />
          <h1 className="site-name">ASTRO DIGITAL SOLUTION</h1>
        </a>

        <nav className={`navmenu ${isMobileNavOpen ? 'navmenu-open' : ''}`}>
          <ul className="nav-list">
            <li className="nav-item">
              <a href="#hero" className="nav-link active">Home</a>
            </li>
            <li className="nav-item">
              <a href="tentang_kami.html" className="nav-link">About</a>
            </li>
            <li className="nav-item">
              <a href="#services" className="nav-link">Services</a>
            </li>
            <li className="nav-item">
              <a href="contact.html" className="nav-link">Contact</a>
            </li>
          </ul>
          <button
            className="mobile-nav-toggle"
            onClick={toggleMobileNav}
            aria-label="Toggle mobile navigation"
          >
            <i className="bi bi-list"></i>
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;