import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './Navbar.css';

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <button className={`navbar-link${location.pathname === '/' ? ' active' : ''}`} onClick={() => navigate('/')}>Home</button>
        <button className={`navbar-link${location.pathname === '/catalog' ? ' active' : ''}`} onClick={() => navigate('/catalog')}>Catalog</button>
      </div>
      <div className="navbar-center">
        <span className="navbar-logo">JeWePe</span>
      </div>
      <div className="navbar-right">
        <button className="navbar-link login">Login/Sign Up</button>
        <button className="navbar-link">Contact</button>
      </div>
    </nav>
  );
}