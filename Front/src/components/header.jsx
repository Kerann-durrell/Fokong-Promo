import React from 'react';
import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = (time = 0) => {
    setTimeout(() => {
        setIsMenuOpen(!isMenuOpen);
    }, time);
  };



  return (
    <header className="navbar navbar-expand-lg fixed-top shadow-sm custom-header">
      <div className="container">
        
        <div className="col-4 d-flex justify-content-start align-items-center">
          <div className="d-flex align-items-center text-primary">
            <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="currentColor" className="bi bi-tag-fill" viewBox="0 0 16 16">
              <path d="M2 1a1 1 0 0 0-1 1v4.586a1 1 0 0 0 .293.707l7 7a1 1 0 0 0 1.414 0l7-7A1 1 0 0 0 16 5.586V2a1 1 0 0 0-1-1H2zm9 6a1 1 0 1 1 0-2 1 1 0 0 1 0 2z"/>
            </svg>
            <span className="ms-2 fw-bold"></span>
          </div>
        </div>

        <div className="col-4 d-flex justify-content-center">
          <a className="navbar-brand brand-name fs-3" href="/">
            CODE<span style={{ color: '#ffc107' }}>PROMO</span>
          </a>
        </div>

        <div className="col-4 d-flex justify-content-end">
          <nav className="nav d-none d-md-flex">
            <a className="nav-link nav-link-custom" href="#avantages">Avantages</a>
            <a className="nav-link nav-link-custom" href="#comment">Comment utiliser</a>
            <a className="btn btn-outline-primary ms-3 rounded-pill" href="#contact">Contact</a>
          </nav>
          
          <button className="navbar-toggler d-md-none" type="button" onClick={toggleMenu} aria-controls="navbarNav" aria-expanded={isMenuOpen} aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>

            {isMenuOpen && (
              <div className="mobile-menu position-absolute top-100 start-0 w-100 bg-white shadow-lg p-3" onClick={() => toggleMenu(250)}>
                <a className="nav-link nav-link-custom d-block mb-2" href="#avantages">Avantages</a>
                <a className="nav-link nav-link-custom d-block mb-2" href="#comment">Comment utiliser</a>
                <a className="btn btn-outline-primary w-100 rounded-pill" href="#contact" >Contact</a>
              </div>
            )}
        </div>

      </div>
    </header>
  );
};

export default Header;