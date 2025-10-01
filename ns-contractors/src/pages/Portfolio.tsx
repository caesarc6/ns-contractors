import "./Portfolio.css";
import beforeAfterImage from "../assets/beforeafter.png";

const Portfolio = () => {
  return (
    <div className="portfolio">
      <div className="container">
        {/* Hero Section */}
        <section className="portfolio-hero">
          <h1>Our Portfolio</h1>
          <p className="hero-subtitle">
            See Our Recent Work & Completed Projects
          </p>
        </section>

        {/* Portfolio Gallery */}
        <section className="portfolio-gallery">
          <div className="gallery-filters">
            <button className="filter-btn active">All Projects</button>
            <button className="filter-btn">Kitchen Renovations</button>
            <button className="filter-btn">Bathroom Remodels</button>
            <button className="filter-btn">Tiling Work</button>
            <button className="filter-btn">Roofing</button>
            <button className="filter-btn">General Construction</button>
          </div>

          <div className="gallery-grid">
            {/* Kitchen Projects */}
            <div className="portfolio-item" data-category="kitchen">
              <div className="portfolio-image">
                <div className="image-placeholder">Kitchen Renovation</div>
                <div className="portfolio-overlay">
                  <h3>Modern Kitchen Renovation</h3>
                  <p>Queens, NY</p>
                </div>
              </div>
            </div>

            {/* Bathroom Projects */}
            <div className="portfolio-item" data-category="bathroom">
              <div className="portfolio-image">
                <div className="image-placeholder">Bathroom Renovation</div>
                <div className="portfolio-overlay">
                  <h3>Luxury Bathroom Renovation</h3>
                  <p>Queens, NY</p>
                </div>
              </div>
            </div>

            {/* Tiling Projects */}
            <div className="portfolio-item" data-category="tiling">
              <div className="portfolio-image">
                <div className="image-placeholder">Kitchen Backsplash</div>
                <div className="portfolio-overlay">
                  <h3>Custom Kitchen Backsplash</h3>
                  <p>Queens, NY</p>
                </div>
              </div>
            </div>

            {/* Roofing Projects */}
            <div className="portfolio-item" data-category="roofing">
              <div className="portfolio-image">
                <div className="image-placeholder">Roof Replacement</div>
                <div className="portfolio-overlay">
                  <h3>Complete Roof Replacement</h3>
                  <p>Queens, NY</p>
                </div>
              </div>
            </div>

            {/* General Construction */}
            <div className="portfolio-item" data-category="construction">
              <div className="portfolio-image">
                <div className="image-placeholder">Deck Construction</div>
                <div className="portfolio-overlay">
                  <h3>Custom Deck Construction</h3>
                  <p>Brooklyn, NY</p>
                </div>
              </div>
            </div>

            <div className="portfolio-item" data-category="construction">
              <div className="portfolio-image">
                <div className="image-placeholder">Basement Renovation</div>
                <div className="portfolio-overlay">
                  <h3>Basement Renovation</h3>
                  <p>Queens, NY</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Before/After Section */}
        <section className="before-after">
          <h2>Before & After Transformations</h2>
          <div className="before-after-grid">
            <div className="before-after-item">
              <div className="before-after-images">
                <img
                  src={beforeAfterImage}
                  alt="Before and After Transformation"
                  className="before-after-image"
                />
              </div>
              <div className="before-after-content">
                <h3>Kitchen Transformation</h3>
                <p>
                  Complete kitchen renovation including new cabinets,
                  countertops, and appliances.
                </p>
                <span className="location">Queens, NY</span>
              </div>
            </div>

            <div className="before-after-item">
              <div className="before-after-images">
                <div className="before-image">
                  <div className="image-placeholder">Before</div>
                  <span>Before</span>
                </div>
                <div className="after-image">
                  <div className="image-placeholder">After</div>
                  <span>After</span>
                </div>
              </div>
              <div className="before-after-content">
                <h3>Bathroom Renovation</h3>
                <p>
                  Luxury bathroom makeover with modern fixtures and elegant
                  tiling.
                </p>
                <span className="location">Brooklyn, NY</span>
              </div>
            </div>
          </div>
        </section>

        {/* Project Stats */}
        <section className="project-stats">
          <div className="stats-grid">
            <div className="stat">
              <div className="stat-number">500+</div>
              <div className="stat-label">Projects Completed</div>
            </div>
            <div className="stat">
              <div className="stat-number">100%</div>
              <div className="stat-label">Customer Satisfaction</div>
            </div>
            <div className="stat">
              <div className="stat-number">20+</div>
              <div className="stat-label">Years Experience</div>
            </div>
            <div className="stat">
              <div className="stat-number">24/7</div>
              <div className="stat-label">Emergency Service</div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="portfolio-cta">
          <div className="cta-content">
            <h2>Ready to Start Your Project?</h2>
            <p>
              Let us transform your home with the same quality and attention to
              detail shown in our portfolio.
            </p>
            <div className="cta-buttons">
              <a href="/contact" className="cta-button primary">
                Get Your Free Estimate
              </a>
              <a href="/services" className="cta-button secondary">
                View Our Services
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Portfolio;
