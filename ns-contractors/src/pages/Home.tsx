import "./Home.css";

const Home = () => {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Over 20 Years of Trusted Home Repair & Construction Services</h1>
          <p className="hero-subtitle">
            From tiling to roofing – we do it all.
          </p>
          <a href="/contact" className="cta-button">
            Request a Free Estimate
          </a>
        </div>
      </section>

      {/* Quick Intro */}
      <section className="intro">
        <div className="container">
          <div className="intro-content">
            <h2>Welcome to Alex NS Contractor</h2>
            <p>
              For over 20 years, Alex NS Contractor has been your trusted
              partner for home repair and construction services in the NYC area.
              As a family-owned business, we pride ourselves on delivering
              quality workmanship, reliability, and exceptional customer
              service. From small repairs to major renovations, we have the
              experience and expertise to bring your vision to life.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="featured-services">
        <div className="container">
          <h2>Our Featured Services</h2>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">🔨</div>
              <h3>Tiling & Renovations</h3>
              <p>
                Professional tiling services for bathrooms, kitchens, and more.
                Quality materials and expert installation.
              </p>
              <a href="/services" className="service-link">
                Learn More
              </a>
            </div>

            <div className="service-card">
              <div className="service-icon">🏠</div>
              <h3>Roofing & Gutters</h3>
              <p>
                Complete roofing solutions including repairs, replacements, and
                gutter installation and maintenance.
              </p>
              <a href="/services" className="service-link">
                Learn More
              </a>
            </div>

            <div className="service-card">
              <div className="service-icon">🎨</div>
              <h3>Painting & Flooring</h3>
              <p>
                Interior and exterior painting services plus professional
                flooring installation and refinishing.
              </p>
              <a href="/services" className="service-link">
                Learn More
              </a>
            </div>

            <div className="service-card">
              <div className="service-icon">🔥</div>
              <h3>Boiler Installation & Repairs</h3>
              <p>
                Expert heating system installation, maintenance, and emergency
                repairs for your home comfort.
              </p>
              <a href="/services" className="service-link">
                Learn More
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Testimonial Preview */}
      <section className="testimonial-preview">
        <div className="container">
          <div className="testimonial-content">
            <blockquote>
              "Alex and his team did an amazing job renovating our kitchen.
              Professional, reliable, and the quality of work exceeded our
              expectations. Highly recommended!"
            </blockquote>
            <cite>- Sarah M., Queens, NY</cite>
            <a href="/testimonials" className="testimonial-link">
              Read More Reviews
            </a>
          </div>
        </div>
      </section>

      {/* Call-to-Action Banner */}
      <section className="cta-banner">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Start Your Project?</h2>
            <p>
              Get your free estimate today and see why thousands of NYC
              homeowners trust Alex NS Contractor.
            </p>
            <div className="cta-buttons">
              <a href="tel:+1234567890" className="cta-button primary">
                Call Now for a Free Estimate
              </a>
              <a href="/contact" className="cta-button secondary">
                Contact Us Online
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
