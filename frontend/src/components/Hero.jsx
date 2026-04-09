import React from 'react';
import { Link } from 'react-router-dom';
import './Hero.css';
import bgImage from '../assets/farm-bg.png';

const Hero = () => {
  return (
    <div className="hero-container" style={{ backgroundImage: `url(${bgImage})` }}>
      {/* Navbar placeholder for logo */}
      <nav className="hero-navbar">
        <div className="logo">
           {/* Simple inline SVG replacing the logo for now */}
           <svg width="60" height="60" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M50 10 L20 40 L50 90 L80 40 Z" fill="#71AC2D" />
           </svg>
        </div>
        <div className="nav-links">
           <Link to="/login" className="nav-link">Login</Link>
        </div>
      </nav>

      {/* Main Hero Content */}
      <div className="hero-content">
        <h1>Advising For Crop Cultivation Using Machine Learning</h1>
        <div className="hero-buttons">
          <Link to="/dashboard" className="btn">PREDICT NOW</Link>
          <Link to="/tools" className="btn btn-search">SEARCH CROP</Link>
        </div>
      </div>
    </div>
  );
};

export default Hero;
