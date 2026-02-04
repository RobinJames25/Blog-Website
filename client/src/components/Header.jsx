import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom'; 
import imageAvatar from '../assets/image-avatar.jpg';
import iconMoon from '../assets/icon-moon.svg';
import iconSun from '../assets/icon-sun.svg';
import iconMenu from '../assets/icon-menu.png'; // Ensure you have this
import iconClose from '../assets/icon-close.svg'; // You might need a close icon, or reuse menu

const Header = () => {
  const location = useLocation(); 
  
  // 1. State for Dark Mode
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem('theme') === 'dark';
  });

  // 2. State for Mobile Menu
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add('dark-theme');
      localStorage.setItem('theme', 'dark');
    } else {
      document.body.classList.remove('dark-theme');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  // Close menu when route changes (user clicks a link)
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  const isActive = (path) => location.pathname === path ? 'active' : '';

  const toggleTheme = () => setIsDarkMode(prev => !prev);
  const toggleMenu = () => setIsMenuOpen(prev => !prev);

  return (
    <header className="header">
      <Link to="/" className="header__avatar-link">
        <img src={imageAvatar} alt="My photo" className="header__avatar" />
      </Link>

      {/* 3. Hamburger Button (Visible only on mobile via CSS) */}
      <button id="hamburger-button" onClick={toggleMenu} aria-label="Toggle menu">
        <img src={isMenuOpen ? iconClose : iconMenu} alt="Menu" />
      </button>

      {/* 4. Navbar - Added dynamic class 'open' */}
      <nav className={`header__navbar ${isMenuOpen ? 'open' : ''}`}>
        <ul className="header__list">
          <li className="header__item">
            <Link to="/" className={`header__item-link ${isActive('/')}`}>Home</Link>
          </li>
          <li className="header__item">
            <Link to="/blog" className={`header__item-link ${isActive('/blog')}`}>Blog</Link>
          </li>
          <li className="header__item">
            <Link to="/about" className={`header__item-link ${isActive('/about')}`}>About</Link>
          </li>
          <li className="header__item">
            <Link to="/newsletter" className={`header__item-link ${isActive('/newsletter')}`}>Newsletter</Link>
          </li>
        </ul>
      </nav>
      
      <button className="header__toggle" onClick={toggleTheme}>
        <img 
          src={isDarkMode ? iconSun : iconMoon} 
          alt="Theme Toggle" 
          className="header__toggle-img" 
        />
      </button>
    </header>
  );
};

export default Header;