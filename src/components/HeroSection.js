import React from 'react';
import heroBg from '../assets/hero-bg.jpg';
import './HeroSection.css';

export default function HeroSection() {
  return (
    <section className="hero-section" style={{ backgroundImage: `url(${heroBg})` }}>
      <div className="hero-overlay">
        <h1 className="hero-title">WEDDING ORGANIZER</h1>
        <div className="hero-subtitle">
          Professional &nbsp; | &nbsp; Memorable &nbsp; | &nbsp; Perfect
        </div>
      </div>
    </section>
  );
}