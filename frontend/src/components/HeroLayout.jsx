import React from 'react';
import { Link } from 'react-router-dom';
import './Hero.css';
import bgImage from '../assets/farm-bg.png';

const HeroLayout = ({ children, showNavLinks = true }) => {
  return (
    <div className="hero-container" style={{ backgroundImage: `url(${bgImage})` }}>
      <nav className="hero-navbar">
        <Link to="/" className="logo">
           <svg width="60" height="60" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M50 10 L20 40 L50 90 L80 40 Z" fill="#71AC2D" />
           </svg>
        </Link>
        {showNavLinks && (
          <div className="nav-links">
             <Link to="/login" className="nav-link">Login</Link>
             <Link to="/register" className="nav-link">Register</Link>
          </div>
        )}
      </nav>

      <div className="hero-content">
        <h1>Advising For Crop Cultivation Using Machine Learning</h1>
        {children}
      </div>
    </div>
  );
};

export default HeroLayout;
