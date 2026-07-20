import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Navbar({ language, onLanguageChange }) {
  const [searchInput, setSearchInput] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchInput.trim()) {
      navigate(`/search/${searchInput}`);
      setSearchInput('');
    }
  };

  const handleCategoryClick = (category) => {
    navigate(`/category/${category}`);
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top">
      <div className="container-fluid">
        {/* Logo and Brand */}
        <Link className="navbar-brand fw-bold" to="/">
          <i className="bi bi-newspaper"></i> Newsify
        </Link>

        {/* Toggle button for mobile */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
          aria-controls="navbarContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navbar Content */}
        <div className="collapse navbar-collapse" id="navbarContent">
          {/* Navigation Links */}
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link" to="/">
                <i className="bi bi-house"></i> Home
              </Link>
            </li>
            <li className="nav-item">
              <button
                className="nav-link btn btn-link"
                onClick={() => handleCategoryClick('technology')}
              >
                <i className="bi bi-laptop"></i> Technology
              </button>
            </li>
            <li className="nav-item">
              <button
                className="nav-link btn btn-link"
                onClick={() => handleCategoryClick('business')}
              >
                <i className="bi bi-briefcase"></i> Business
              </button>
            </li>
            <li className="nav-item">
              <button
                className="nav-link btn btn-link"
                onClick={() => handleCategoryClick('sports')}
              >
                <i className="bi bi-trophy"></i> Sports
              </button>
            </li>
            <li className="nav-item">
              <button
                className="nav-link btn btn-link"
                onClick={() => handleCategoryClick('health')}
              >
                <i className="bi bi-heart"></i> Health
              </button>
            </li>
          </ul>

          {/* Search Bar */}
          <form className="d-flex me-3 mb-2 mb-lg-0" onSubmit={handleSearch}>
            <input
              className="form-control form-control-sm me-2"
              type="search"
              placeholder="Search news..."
              aria-label="Search"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
            />
            <button className="btn btn-outline-light btn-sm" type="submit">
              <i className="bi bi-search"></i> 
            </button>
          </form>

          {/* Language Dropdown */}
          <div className="dropdown">
            <button
              className="btn btn-outline-light btn-sm dropdown-toggle"
              type="button"
              id="languageDropdown"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              <i className="bi bi-globe"></i> {language === 'en' ? 'English' : language === 'hi' ? 'हिंदी' : 'Gujarati'}
            </button>
            <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="languageDropdown">
              <li>
                <button
                  className={`dropdown-item ${language === 'en' ? 'active' : ''}`}
                  onClick={() => onLanguageChange('en')}
                >
                  English
                </button>
              </li>
              <li>
                <button
                  className={`dropdown-item ${language === 'hi' ? 'active' : ''}`}
                  onClick={() => onLanguageChange('hi')}
                >
                  हिंदी (Hindi)
                </button>
              </li>
              <li>
                <button
                  className={`dropdown-item ${language === 'gu' ? 'active' : ''}`}
                  onClick={() => onLanguageChange('gu')}
                >
                  Gujarati
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;