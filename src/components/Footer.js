import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="footer-content">
        <div className="footer-section">
          <h3>The Flavor Corner</h3>
          <p>Bold flavor, design that sparks appetite. Experience fast food elevated to an art form.</p>
        </div>
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#menu">Menu</a></li>
            <li><a href="#drinks">Drinks</a></li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Contact</h4>
          <p>📍 Street 123, Your City</p>
          <p>📞 +1 (555) 123-4567</p>
          <p>✉️ hello@flavorcorner.com</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2024 The Flavor Corner. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
