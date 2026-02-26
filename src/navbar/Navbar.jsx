import React, { useState } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <nav className="navbar">
        {/* Logo */}
        <div className="nav-logo">
          <img
            src="https://chvapps.in/images/Logo1.webp"
            alt="DevFusion Hackathon"
            onError={(e) => {
              e.target.src =
                'https://placehold.co/150x60/21A33F/FFFFFF?text=DevFusion';
            }}
          />
        </div>

        {/* Desktop Menu */}
        <div className="nav-menu">
          <a href="/" className="nav-link">Home</a>
          <a href="/challenge" className="nav-link">The Challenge</a>
          <a href="/Timeline" className="nav-link">Timeline</a>
          <a href="/prizes" className="nav-link">Prizes</a>
          <a href="/RulesFAQ" className="nav-link">RulesFAQ</a>

          <a
            href="/Registration/Registration"
            className="connect-btn"
          >
            Register Now!
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="mobile-toggle"
          onClick={() => setOpen(!open)}
          aria-label="Toggle Menu"
        >
          <i className={`fas ${open ? 'fa-times' : 'fa-bars'}`} />
        </button>
      </nav>

      {/* Mobile Menu */}
      {open && (
        <div className="mobile-menu">
          <a href="/" className="mobile-link" onClick={() => setOpen(false)}>Home</a>
          <a href="/challenge" className="mobile-link" onClick={() => setOpen(false)}>The Challenge</a>
          <a href="/Timeline" className="mobile-link" onClick={() => setOpen(false)}>Timeline</a>
          <a href="/prizes" className="mobile-link" onClick={() => setOpen(false)}>Prizes</a>
          <a href="/RulesFAQ" className="mobile-link" onClick={() => setOpen(false)}>RulesFAQ</a>

          <div style={{ padding: '1.5rem' }}>
            <a
              href="/Registration/Registration"
              className="connect-btn"
              style={{ display: 'block', textAlign: 'center' }}
              onClick={() => setOpen(false)}
            >
              Register Now!
            </a>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
