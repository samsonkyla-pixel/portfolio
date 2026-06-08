import { useState } from 'react';
import { ArrowRight, Sun, Moon, Menu } from 'lucide-react';
import './HeroSection.css';

export default function HeroSection({ darkMode, toggleDarkMode }) {
  return (
    <header className="hero-section animate-in">
      {/* Top Header Navigation */}
      <div className="header-nav">
        <div className="header-logo">
          <span className="logo-dot">•</span> KYLA
        </div>
        <div className="header-actions-row">
          <button className="theme-toggle-btn" onClick={toggleDarkMode} aria-label="Toggle theme">
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button className="menu-btn" aria-label="Open menu">
            <span className="menu-text">MENU</span>
            <Menu size={16} />
          </button>
        </div>
      </div>

      {/* Hero Core Content: 3 Columns on Desktop */}
      <div className="hero-grid">
        {/* Left Column: Introductions */}
        <div className="hero-intro-col">
          <div className="hero-intro-content">
            <div className="status-badge-inline">
              <span className="status-dot">•</span>
              <span className="status-text">AVAILABLE FOR WORK</span>
            </div>
            <p className="hero-salutation serif-heading">Hey. I'm Kyla,</p>
            <h1 className="hero-main-title serif-heading">
              A UI/UX<br />
              <span className="ampersand">&amp;</span> Brand<br />
              DESIGNER
            </h1>
            <p className="hero-description">
              Transforming ideas into stunning visuals — UI/UX and brand design that captivates, engages, and delivers results.
            </p>
            <a href="#contact" className="contact-pill-btn">
              <span>CONTACT ME</span>
              <div className="arrow-circle">
                <ArrowRight size={14} />
              </div>
            </a>
          </div>
        </div>

        {/* Center Column: Arched Profile Photo Frame with kyla.jpg */}
        <div className="hero-portrait-col">
          <div className="arch-photo-frame">
            <img src="/kyla.jpg" alt="Kyla Samson" className="profile-photo-img" />
          </div>
        </div>

        {/* Right Column: Statistics */}
        <div className="hero-stats-col">
          <div className="hero-stats-content">
            <div className="stat-item">
              <div className="stat-value serif-heading">2026</div>
              <div className="stat-label">Freelance Designer</div>
            </div>
            <div className="stat-item">
              <div className="stat-value serif-heading">2027</div>
              <div className="stat-label">BSIT Graduate</div>
            </div>
            <div className="stat-item">
              <div className="stat-value serif-heading">100%</div>
              <div className="stat-label">User-Centered Focus</div>
            </div>
            <div className="stat-item">
              <div className="stat-value serif-heading">10+</div>
              <div className="stat-label">Modern Prototypes</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Capabilities Row */}
      <div className="capabilities-row">
        <div className="capability-card">
          <h4 className="capability-title serif-heading">USER-CENTERED DESIGN</h4>
          <p className="capability-desc">Intuitive and engaging experiences tailored for your audience.</p>
        </div>
        <div className="capability-card">
          <h4 className="capability-title serif-heading">BRAND IDENTITY & STRATEGY</h4>
          <p className="capability-desc">Strong visual storytelling that makes your brand unforgettable.</p>
        </div>
        <div className="capability-card">
          <h4 className="capability-title serif-heading">RESPONSIVE & MODERN UI</h4>
          <p className="capability-desc">Pixel-perfect designs optimized for all devices.</p>
        </div>
        <div className="capability-card">
          <h4 className="capability-title serif-heading">SEAMLESS PROTOTYPING</h4>
          <p className="capability-desc">Interactive mockups to bring ideas to life before development.</p>
        </div>
      </div>
    </header>
  );
}
