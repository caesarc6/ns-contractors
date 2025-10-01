import { Link } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              <h3>Alex NS Contractor</h3>
              <p>
                Over 20 Years of Trusted Home Repair & Construction Services
              </p>
            </div>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/about">About</Link>
              </li>
              <li>
                <Link to="/services">Services</Link>
              </li>
              <li>
                <Link to="/portfolio">Portfolio</Link>
              </li>
              <li>
                <Link to="/testimonials">Testimonials</Link>
              </li>
              <li>
                <Link to="/contact">Contact</Link>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Contact Info</h4>
            <div className="contact-info">
              <p>
                <strong>Phone:</strong>{" "}
                <a href="tel:+1234567890">(123) 456-7890</a>
              </p>
              <p>
                <strong>Email:</strong>{" "}
                <a href="mailto:info@alexnscontractor.com">
                  info@alexnscontractor.com
                </a>
              </p>
              <p>
                <strong>Service Area:</strong> Queens, Brooklyn, NYC Metro
              </p>
            </div>
          </div>

          <div className="footer-section">
            <h4>Follow Us</h4>
            <div className="social-links">
              <a href="#" className="social-link">
                Instagram
              </a>
              <a href="#" className="social-link">
                Facebook
              </a>
              <a href="#" className="social-link">
                TikTok
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p>&copy; 2024 Alex NS Contractor. All rights reserved.</p>
            <div className="footer-legal">
              <span>Licensed & Insured</span>
              <span>NYC License #12345</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
