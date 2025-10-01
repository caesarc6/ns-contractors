import "./Services.css";

const Services = () => {
  return (
    <div className="services">
      <div className="container">
        {/* Hero Section */}
        <section className="services-hero">
          <h1>Our Services</h1>
          <p className="hero-subtitle">
            Comprehensive Home Repair & Construction Solutions
          </p>
        </section>

        {/* Services Categories */}
        <section className="services-categories">
          {/* General Construction & Remodeling */}
          <div className="service-category">
            <div className="category-header">
              <h2>General Construction & Remodeling</h2>
              <p>Complete construction and remodeling services for your home</p>
            </div>
            <div className="services-grid">
              <div className="service-item">
                <div className="service-image">
                  <div className="image-placeholder">Room Addition</div>
                </div>
                <div className="service-content">
                  <h3>Room Additions</h3>
                  <p>
                    Expand your living space with professional room additions
                    designed to match your home's style.
                  </p>
                  <a href="/contact" className="quote-button">
                    Get a Quote
                  </a>
                </div>
              </div>

              <div className="service-item">
                <div className="service-image">
                  <div className="image-placeholder">Demolition</div>
                </div>
                <div className="service-content">
                  <h3>Demolition & Reconstruction</h3>
                  <p>
                    Safe and efficient demolition services followed by complete
                    reconstruction to your specifications.
                  </p>
                  <a href="/contact" className="quote-button">
                    Get a Quote
                  </a>
                </div>
              </div>

              <div className="service-item">
                <div className="service-image">
                  <div className="image-placeholder">Closets</div>
                </div>
                <div className="service-content">
                  <h3>Custom Closets</h3>
                  <p>
                    Maximize your storage space with custom-built closets and
                    organizational systems.
                  </p>
                  <a href="/contact" className="quote-button">
                    Get a Quote
                  </a>
                </div>
              </div>

              <div className="service-item">
                <div className="service-image">
                  <div className="image-placeholder">Balconies</div>
                </div>
                <div className="service-content">
                  <h3>Balconies & Decks</h3>
                  <p>
                    Beautiful and durable outdoor spaces including balconies,
                    decks, and patios.
                  </p>
                  <a href="/contact" className="quote-button">
                    Get a Quote
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Interior Work */}
          <div className="service-category">
            <div className="category-header">
              <h2>Interior Work</h2>
              <p>
                Transform your interior spaces with our expert craftsmanship
              </p>
            </div>
            <div className="services-grid">
              <div className="service-item">
                <div className="service-image">
                  <div className="image-placeholder">Tiling</div>
                </div>
                <div className="service-content">
                  <h3>Tiling Services</h3>
                  <p>
                    Professional tile installation for bathrooms, kitchens,
                    floors, and backsplashes.
                  </p>
                  <a href="/contact" className="quote-button">
                    Get a Quote
                  </a>
                </div>
              </div>

              <div className="service-item">
                <div className="service-image">
                  <div className="image-placeholder">Flooring</div>
                </div>
                <div className="service-content">
                  <h3>Flooring Installation</h3>
                  <p>
                    Hardwood, laminate, tile, and carpet installation with
                    expert precision.
                  </p>
                  <a href="/contact" className="quote-button">
                    Get a Quote
                  </a>
                </div>
              </div>

              <div className="service-item">
                <div className="service-image">
                  <div className="image-placeholder">Drywall</div>
                </div>
                <div className="service-content">
                  <h3>Drywall & Plastering</h3>
                  <p>
                    Professional drywall installation, repair, and plastering
                    for smooth, perfect walls.
                  </p>
                  <a href="/contact" className="quote-button">
                    Get a Quote
                  </a>
                </div>
              </div>

              <div className="service-item">
                <div className="service-image">
                  <div className="image-placeholder">Painting</div>
                </div>
                <div className="service-content">
                  <h3>Interior Painting</h3>
                  <p>
                    High-quality interior painting services with attention to
                    detail and clean finishes.
                  </p>
                  <a href="/contact" className="quote-button">
                    Get a Quote
                  </a>
                </div>
              </div>

              <div className="service-item">
                <div className="service-image">
                  <div className="image-placeholder">Doors</div>
                </div>
                <div className="service-content">
                  <h3>Doors & Windows</h3>
                  <p>
                    Installation and repair of doors and windows for improved
                    functionality and energy efficiency.
                  </p>
                  <a href="/contact" className="quote-button">
                    Get a Quote
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Kitchen & Bathroom Renovations */}
          <div className="service-category">
            <div className="category-header">
              <h2>Kitchen & Bathroom Renovations</h2>
              <p>
                Complete kitchen and bathroom makeovers that transform your home
              </p>
            </div>
            <div className="services-grid">
              <div className="service-item">
                <div className="service-image">
                  <div className="image-placeholder">Kitchen</div>
                </div>
                <div className="service-content">
                  <h3>Kitchen Renovations</h3>
                  <p>
                    Complete kitchen makeovers including cabinets, countertops,
                    and modern fixtures.
                  </p>
                  <a href="/contact" className="quote-button">
                    Get a Quote
                  </a>
                </div>
              </div>

              <div className="service-item">
                <div className="service-image">
                  <div className="image-placeholder">Bathroom</div>
                </div>
                <div className="service-content">
                  <h3>Bathroom Renovations</h3>
                  <p>
                    Beautiful bathroom transformations with modern fixtures and
                    elegant finishes.
                  </p>
                  <a href="/contact" className="quote-button">
                    Get a Quote
                  </a>
                </div>
              </div>

              <div className="service-item">
                <div className="service-image">
                  <div className="image-placeholder">Cabinets</div>
                </div>
                <div className="service-content">
                  <h3>Custom Cabinets</h3>
                  <p>
                    Custom-built cabinets and storage solutions for kitchens and
                    bathrooms.
                  </p>
                  <a href="/contact" className="quote-button">
                    Get a Quote
                  </a>
                </div>
              </div>

              <div className="service-item">
                <div className="service-image">
                  <div className="image-placeholder">Backsplash</div>
                </div>
                <div className="service-content">
                  <h3>Backsplashes & Countertops</h3>
                  <p>
                    Beautiful backsplashes and countertops to complete your
                    kitchen or bathroom.
                  </p>
                  <a href="/contact" className="quote-button">
                    Get a Quote
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Exterior Work */}
          <div className="service-category">
            <div className="category-header">
              <h2>Exterior Work</h2>
              <p>
                Protect and enhance your home's exterior with our expert
                services
              </p>
            </div>
            <div className="services-grid">
              <div className="service-item">
                <div className="service-image">
                  <div className="image-placeholder">Roofing</div>
                </div>
                <div className="service-content">
                  <h3>Roofing & Gutters</h3>
                  <p>
                    Complete roofing solutions including repairs, replacements,
                    and gutter installation.
                  </p>
                  <a href="/contact" className="quote-button">
                    Get a Quote
                  </a>
                </div>
              </div>

              <div className="service-item">
                <div className="service-image">
                  <div className="image-placeholder">Siding</div>
                </div>
                <div className="service-content">
                  <h3>Siding & Exterior Walls</h3>
                  <p>
                    Professional siding installation and repair to protect and
                    beautify your home.
                  </p>
                  <a href="/contact" className="quote-button">
                    Get a Quote
                  </a>
                </div>
              </div>

              <div className="service-item">
                <div className="service-image">
                  <div className="image-placeholder">Decks</div>
                </div>
                <div className="service-content">
                  <h3>Decks & Balconies</h3>
                  <p>
                    Beautiful outdoor living spaces including decks, balconies,
                    and patios.
                  </p>
                  <a href="/contact" className="quote-button">
                    Get a Quote
                  </a>
                </div>
              </div>

              <div className="service-item">
                <div className="service-image">
                  <div className="image-placeholder">Masonry</div>
                </div>
                <div className="service-content">
                  <h3>Masonry Work</h3>
                  <p>
                    Expert masonry services including brickwork, stone work, and
                    concrete projects.
                  </p>
                  <a href="/contact" className="quote-button">
                    Get a Quote
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Plumbing & Heating */}
          <div className="service-category">
            <div className="category-header">
              <h2>Plumbing & Heating</h2>
              <p>
                Keep your home comfortable with our heating and plumbing
                expertise
              </p>
            </div>
            <div className="services-grid">
              <div className="service-item">
                <div className="service-image">
                  <div className="image-placeholder">Boiler</div>
                </div>
                <div className="service-content">
                  <h3>Boiler Installation & Repairs</h3>
                  <p>
                    Expert boiler installation, maintenance, and emergency
                    repair services.
                  </p>
                  <a href="/contact" className="quote-button">
                    Get a Quote
                  </a>
                </div>
              </div>

              <div className="service-item">
                <div className="service-image">
                  <div className="image-placeholder">Radiator</div>
                </div>
                <div className="service-content">
                  <h3>Radiator Work</h3>
                  <p>
                    Professional radiator installation, repair, and maintenance
                    services.
                  </p>
                  <a href="/contact" className="quote-button">
                    Get a Quote
                  </a>
                </div>
              </div>

              <div className="service-item">
                <div className="service-image">
                  <div className="image-placeholder">Plumbing</div>
                </div>
                <div className="service-content">
                  <h3>Minor Plumbing Repairs</h3>
                  <p>
                    Quick and reliable plumbing repairs to keep your home
                    running smoothly.
                  </p>
                  <a href="/contact" className="quote-button">
                    Get a Quote
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Handyman & Home Repairs */}
          <div className="service-category">
            <div className="category-header">
              <h2>Handyman & Home Repairs</h2>
              <p>
                Complete handyman services for all your home maintenance needs
              </p>
            </div>
            <div className="services-grid">
              <div className="service-item">
                <div className="service-image">
                  <div className="image-placeholder">Carpentry</div>
                </div>
                <div className="service-content">
                  <h3>Carpentry Services</h3>
                  <p>
                    Expert carpentry work including custom shelving, trim work,
                    and repairs.
                  </p>
                  <a href="/contact" className="quote-button">
                    Get a Quote
                  </a>
                </div>
              </div>

              <div className="service-item">
                <div className="service-image">
                  <div className="image-placeholder">Shelving</div>
                </div>
                <div className="service-content">
                  <h3>Closets & Shelving</h3>
                  <p>
                    Custom closet organization systems and shelving solutions.
                  </p>
                  <a href="/contact" className="quote-button">
                    Get a Quote
                  </a>
                </div>
              </div>

              <div className="service-item">
                <div className="service-image">
                  <div className="image-placeholder">Repairs</div>
                </div>
                <div className="service-content">
                  <h3>Small Home Fixes</h3>
                  <p>
                    Quick repairs and maintenance for all the small things that
                    need attention.
                  </p>
                  <a href="/contact" className="quote-button">
                    Get a Quote
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="services-cta">
          <div className="cta-content">
            <h2>Ready to Start Your Project?</h2>
            <p>
              Get your free estimate today and see why thousands of NYC
              homeowners trust Alex NS Contractor.
            </p>
            <div className="cta-buttons">
              <a href="/contact" className="cta-button primary">
                Get Your Free Estimate
              </a>
              <a href="tel:+1234567890" className="cta-button secondary">
                Call (123) 456-7890
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Services;
