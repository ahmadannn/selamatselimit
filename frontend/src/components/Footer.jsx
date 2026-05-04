import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <h2 className="footer-brand">LUXE</h2>
        <div className="footer-links">
          <Link to="/">The Archive</Link>
          <Link to="/">Terms of Service</Link>
          <Link to="/">Privacy Policy</Link>
          <Link to="/">Instagram</Link>
        </div>
        <p className="footer-copyright">
          © 2024 LUXE PHOTOGRAPHY. A BESPOKE MONOGRAPH.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
