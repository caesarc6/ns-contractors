import "./Testimonials.css";

const Testimonials = () => {
  return (
    <div className="testimonials">
      <div className="container">
        {/* Hero Section */}
        <section className="testimonials-hero">
          <h1>Customer Testimonials</h1>
          <p className="hero-subtitle">What Our Customers Say About Our Work</p>
        </section>

        {/* Featured Testimonials */}
        <section className="featured-testimonials">
          <div className="testimonials-grid">
            <div className="testimonial-card featured">
              <div className="testimonial-content">
                <div className="stars">⭐⭐⭐⭐⭐</div>
                <blockquote>
                  "Alex and his team did an absolutely amazing job renovating
                  our entire kitchen. They were professional, punctual, and the
                  quality of work exceeded our expectations. The attention to
                  detail was incredible, and they finished on time and within
                  budget. I would definitely recommend them to anyone looking
                  for quality construction work."
                </blockquote>
                <div className="testimonial-author">
                  <div className="author-info">
                    <h4>Sarah M.</h4>
                    <p>Queens, NY</p>
                  </div>
                  <div className="project-type">Kitchen Renovation</div>
                </div>
              </div>
            </div>

            <div className="testimonial-card">
              <div className="testimonial-content">
                <div className="stars">⭐⭐⭐⭐⭐</div>
                <blockquote>
                  "We had Alex's team do a complete bathroom renovation and we
                  couldn't be happier. They were clean, respectful, and did
                  excellent work. The tiling job was perfect, and they helped us
                  choose the right materials. Highly recommended!"
                </blockquote>
                <div className="testimonial-author">
                  <div className="author-info">
                    <h4>Michael R.</h4>
                    <p>Brooklyn, NY</p>
                  </div>
                  <div className="project-type">Bathroom Renovation</div>
                </div>
              </div>
            </div>

            <div className="testimonial-card">
              <div className="testimonial-content">
                <div className="stars">⭐⭐⭐⭐⭐</div>
                <blockquote>
                  "When our roof needed emergency repairs after a storm, Alex
                  came out immediately and fixed the problem. His team was
                  professional and got the job done quickly. We've used them for
                  multiple projects since then and they never disappoint."
                </blockquote>
                <div className="testimonial-author">
                  <div className="author-info">
                    <h4>Jennifer L.</h4>
                    <p>Queens, NY</p>
                  </div>
                  <div className="project-type">Roofing & Emergency Repair</div>
                </div>
              </div>
            </div>

            <div className="testimonial-card">
              <div className="testimonial-content">
                <div className="stars">⭐⭐⭐⭐⭐</div>
                <blockquote>
                  "Alex NS Contractor transformed our outdated home into
                  something beautiful. They handled everything from demolition
                  to final touches. The communication throughout the project was
                  excellent, and we always knew what was happening."
                </blockquote>
                <div className="testimonial-author">
                  <div className="author-info">
                    <h4>David K.</h4>
                    <p>Brooklyn, NY</p>
                  </div>
                  <div className="project-type">Complete Home Renovation</div>
                </div>
              </div>
            </div>

            <div className="testimonial-card">
              <div className="testimonial-content">
                <div className="stars">⭐⭐⭐⭐⭐</div>
                <blockquote>
                  "The tiling work in our kitchen and bathroom is absolutely
                  beautiful. Alex's team was meticulous and took their time to
                  ensure everything was perfect. The quality of work is
                  outstanding and we get compliments all the time."
                </blockquote>
                <div className="testimonial-author">
                  <div className="author-info">
                    <h4>Maria S.</h4>
                    <p>Queens, NY</p>
                  </div>
                  <div className="project-type">Tiling & Flooring</div>
                </div>
              </div>
            </div>

            <div className="testimonial-card">
              <div className="testimonial-content">
                <div className="stars">⭐⭐⭐⭐⭐</div>
                <blockquote>
                  "We needed a new boiler installation and Alex's team did an
                  excellent job. They were knowledgeable, efficient, and cleaned
                  up after themselves. The heating system works perfectly and
                  our energy bills have actually decreased."
                </blockquote>
                <div className="testimonial-author">
                  <div className="author-info">
                    <h4>Robert T.</h4>
                    <p>Brooklyn, NY</p>
                  </div>
                  <div className="project-type">Boiler Installation</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Review Platforms */}
        <section className="review-platforms">
          <h2>Find Us on Review Platforms</h2>
          <div className="platforms-grid">
            <div className="platform-card">
              <div className="platform-logo">G</div>
              <h3>Google Reviews</h3>
              <div className="rating">
                <span className="stars">⭐⭐⭐⭐⭐</span>
                <span className="rating-text">4.9/5 (127 reviews)</span>
              </div>
              <p>
                Read our Google reviews to see what customers say about our
                work.
              </p>
              <a href="#" className="platform-link">
                View Google Reviews
              </a>
            </div>

            <div className="platform-card">
              <div className="platform-logo">Y</div>
              <h3>Yelp</h3>
              <div className="rating">
                <span className="stars">⭐⭐⭐⭐⭐</span>
                <span className="rating-text">4.8/5 (89 reviews)</span>
              </div>
              <p>
                Check out our Yelp profile for detailed customer feedback and
                photos.
              </p>
              <a href="#" className="platform-link">
                View Yelp Reviews
              </a>
            </div>

            <div className="platform-card">
              <div className="platform-logo">F</div>
              <h3>Facebook</h3>
              <div className="rating">
                <span className="stars">⭐⭐⭐⭐⭐</span>
                <span className="rating-text">4.9/5 (156 reviews)</span>
              </div>
              <p>
                Follow us on Facebook for project updates and customer
                testimonials.
              </p>
              <a href="#" className="platform-link">
                View Facebook Reviews
              </a>
            </div>
          </div>
        </section>

        {/* Customer Satisfaction Stats */}
        <section className="satisfaction-stats">
          <h2>Customer Satisfaction</h2>
          <div className="stats-grid">
            <div className="stat">
              <div className="stat-number">98%</div>
              <div className="stat-label">Customer Satisfaction Rate</div>
            </div>
            <div className="stat">
              <div className="stat-number">95%</div>
              <div className="stat-label">Repeat Customer Rate</div>
            </div>
            <div className="stat">
              <div className="stat-number">100%</div>
              <div className="stat-label">Project Completion Rate</div>
            </div>
            <div className="stat">
              <div className="stat-number">4.9/5</div>
              <div className="stat-label">Average Rating</div>
            </div>
          </div>
        </section>

        {/* Video Testimonials Placeholder */}
        <section className="video-testimonials">
          <h2>Video Testimonials</h2>
          <div className="video-grid">
            <div className="video-placeholder">
              <div className="play-button">▶</div>
              <p>Customer Video Testimonial</p>
              <span>Sarah M. - Kitchen Renovation</span>
            </div>
            <div className="video-placeholder">
              <div className="play-button">▶</div>
              <p>Customer Video Testimonial</p>
              <span>Michael R. - Bathroom Renovation</span>
            </div>
            <div className="video-placeholder">
              <div className="play-button">▶</div>
              <p>Customer Video Testimonial</p>
              <span>Jennifer L. - Roofing Project</span>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="testimonials-cta">
          <div className="cta-content">
            <h2>Ready to Join Our Satisfied Customers?</h2>
            <p>
              Experience the same quality service and attention to detail that
              our customers rave about.
            </p>
            <div className="cta-buttons">
              <a href="/contact" className="cta-button primary">
                Get Your Free Estimate
              </a>
              <a href="/portfolio" className="cta-button secondary">
                View Our Work
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Testimonials;
