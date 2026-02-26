import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="devfusion-footer">
      <div className="footer-grid">

        {/* Logo & Description Section */}
        <div className="logo-section">
          <img
            src="https://chvapps.in/images/Logo1.webp"
            alt="DevFusion Logo"
            className="logo-img"
          />
          <p className="footer-description">
            Innovate. Code. Conquer. The premier event for solving the
            future's biggest challenges with technology.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-column">
          <h3 className="footer-heading">Quick Links</h3>
          <div className="footer-nav">
            <a href="#challenge">The Challenge</a>
            <a href="#Timeline">Event Timeline</a>
            <a href="#prizes">Prizes & Awards</a>
            <a href="#rules">Rules & Guidelines</a>
          </div>
        </div>

        {/* Resources */}
        <div className="footer-column">
          <h3 className="footer-heading">Resources</h3>
          <div className="footer-nav">
            <a href="#sponsors">Sponsor Showcase</a>
            <a href="#company">Company Registration</a>
            <a href="#api">API Documentation</a>
            <a href="#support">Contact Support</a>
          </div>
        </div>

        {/* Connect */}
        <div className="footer-column">
          <h3 className="footer-heading">Connect</h3>
          <div className="footer-social">
            <a href="https://github.com" target="_blank" rel="noreferrer" className="social-btn">
              <i className="fab fa-github"></i>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="social-btn">
              <i className="fab fa-twitter"></i>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="social-btn">
              <i className="fab fa-linkedin-in"></i>
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="social-btn">
              <i className="fab fa-facebook-f"></i>
            </a>
          </div>
        </div>

      </div>

      {/* Bottom */}
      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} DevFusion Hackathon. All rights reserved.
          <span className="separator">·</span>
          Built with <span className="heart">♥</span> by the Community.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
