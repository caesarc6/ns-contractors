import "./About.css";

const About = () => {
  return (
    <div className="about">
      <div className="container">
        {/* Hero Section */}
        <section className="about-hero">
          <h1>About Alex NS Contractor</h1>
          <p className="hero-subtitle">
            20+ Years of Excellence in Home Repair & Construction
          </p>
        </section>

        {/* Company Story */}
        <section className="company-story">
          <div className="story-content">
            <div className="story-text">
              <h2>Our Story</h2>
              <p>
                For over two decades, Alex NS Contractor has been a trusted name
                in home repair and construction throughout the NYC area. What
                started as a small family business has grown into one of the
                most reliable contractors in Queens, Brooklyn, and surrounding
                areas.
              </p>
              <p>
                Our commitment to quality, reliability, and customer
                satisfaction has been the cornerstone of our success. We believe
                that every home deserves the best care, and we bring that
                philosophy to every project, no matter how big or small.
              </p>
              <p>
                As a family-owned business, we understand the importance of
                trust and communication. We treat every client's home as if it
                were our own, ensuring that every detail meets our high
                standards.
              </p>
            </div>
            <div className="story-image">
              <div className="image-placeholder">
                {/* Team photo will be added here */}
                <span>Alex & Team at Work</span>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="values">
          <h2>Our Values</h2>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">⭐</div>
              <h3>Quality</h3>
              <p>
                We never compromise on quality. Every project is completed to
                the highest standards using premium materials and expert
                craftsmanship.
              </p>
            </div>

            <div className="value-card">
              <div className="value-icon">🤝</div>
              <h3>Reliability</h3>
              <p>
                When we say we'll be there, we mean it. Our team is known for
                punctuality, clear communication, and meeting deadlines.
              </p>
            </div>

            <div className="value-card">
              <div className="value-icon">😊</div>
              <h3>Customer Satisfaction</h3>
              <p>
                Your satisfaction is our priority. We work closely with you
                throughout the project to ensure your vision becomes reality.
              </p>
            </div>

            <div className="value-card">
              <div className="value-icon">👨‍👩‍👧‍👦</div>
              <h3>Family Values</h3>
              <p>
                As a family-owned business, we understand the importance of
                trust, integrity, and treating every client like family.
              </p>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="team">
          <h2>Meet Our Team</h2>
          <div className="team-content">
            <div className="team-member">
              <div className="member-photo">
                <div className="photo-placeholder">
                  {/* Alex's photo will be added here */}
                  <span>Alex - Owner</span>
                </div>
              </div>
              <div className="member-info">
                <h3>Alex - Owner & Lead Contractor</h3>
                <p>
                  With over 20 years of experience in construction and home
                  repair, Alex leads every project with expertise and attention
                  to detail. His commitment to quality and customer satisfaction
                  has built the foundation of our company's success.
                </p>
              </div>
            </div>

            <div className="team-grid">
              <div className="team-member-small">
                <div className="member-photo-small">
                  <div className="photo-placeholder-small">
                    <span>Team Member</span>
                  </div>
                </div>
                <h4>Skilled Craftsmen</h4>
                <p>
                  Our experienced team of professionals brings decades of
                  combined experience to every project.
                </p>
              </div>

              <div className="team-member-small">
                <div className="member-photo-small">
                  <div className="photo-placeholder-small">
                    <span>Team Member</span>
                  </div>
                </div>
                <h4>Project Managers</h4>
                <p>
                  Dedicated project managers ensure smooth coordination and
                  timely completion of all work.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Experience Stats */}
        <section className="experience-stats">
          <div className="stats-grid">
            <div className="stat">
              <div className="stat-number">20+</div>
              <div className="stat-label">Years Experience</div>
            </div>
            <div className="stat">
              <div className="stat-number">1000+</div>
              <div className="stat-label">Projects Completed</div>
            </div>
            <div className="stat">
              <div className="stat-number">100%</div>
              <div className="stat-label">Customer Satisfaction</div>
            </div>
            <div className="stat">
              <div className="stat-number">24/7</div>
              <div className="stat-label">Emergency Service</div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="about-cta">
          <div className="cta-content">
            <h2>Ready to Work with Us?</h2>
            <p>
              Experience the difference that 20+ years of expertise and family
              values can make for your home.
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

export default About;
