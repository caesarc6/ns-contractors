import { Link } from "react-router-dom";
import { useState } from "react";
import "./Header.css";
import nsLogo from "../assets/ns-llc.png";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <Link to="/" className="logo" onClick={closeMenu}>
            <div className="logo-placeholder">
              <img src={nsLogo} alt="NS LLC Logo" className="logo-img" />
              <span>NS Contractor</span>
            </div>
          </Link>

          <button
            className={`hamburger ${isMenuOpen ? "active" : ""}`}
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <nav className={`nav ${isMenuOpen ? "active" : ""}`}>
            <Link to="/" className="nav-link" onClick={closeMenu}>
              Home
            </Link>
            <Link to="/about" className="nav-link" onClick={closeMenu}>
              About
            </Link>
            <Link to="/services" className="nav-link" onClick={closeMenu}>
              Services
            </Link>
            <Link to="/portfolio" className="nav-link" onClick={closeMenu}>
              Portfolio
            </Link>
            <Link to="/testimonials" className="nav-link" onClick={closeMenu}>
              Testimonials
            </Link>
            <Link to="/contact" className="nav-link" onClick={closeMenu}>
              Contact
            </Link>
          </nav>

          <div className="header-cta">
            <a href="tel:+1234567890" className="phone-link">
              (123) 456-7890
            </a>
            <Link to="/contact" className="cta-button" onClick={closeMenu}>
              Free Estimate
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
