import React from 'react';
import xLogo from '../assets/logo-x.svg';
import gitHubLogo from '../assets/logo-github.svg';
import linkedinLogo from '../assets/logo-linkedin.svg';
import frontendMentorLogo from '../assets/logo-frontend-mentor.svg';
import '../assets/css/Homepage.css';

const Footer = () => {
  return (
    <footer className="footer">
      <p className="footer__text">Made with ❤️ and ☕</p>
      <ul className="footer__list">
        <li className="footer__item">
          <a href="#X" className="footer__item-link">
            <img src={xLogo} alt="My X/Twitter page" className="footer__social" />
          </a>
        </li>
        <li className="footer__item">
          <a href="#GitHub" className="footer__item-link">
            <img src={gitHubLogo} alt="My GitHub page" className="footer__social" />
          </a>
        </li>
        <li className="footer__item">
          <a href="#Linkedin" className="footer__item-link">
            <img src={linkedinLogo} alt="My Linkedin page" className="footer__social" />
          </a>
        </li>
        <li className="footer__item">
          <a href="#FrontendMentor" className="footer__item-link">
            <img src={frontendMentorLogo} alt="My Frontend Mentor page" className="footer__social" />
          </a>
        </li>
      </ul>
    </footer>
  );
};

export default Footer;