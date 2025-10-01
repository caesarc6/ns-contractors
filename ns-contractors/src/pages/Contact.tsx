import { useState } from "react";
import "./Contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    service: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log("Form submitted:", formData);
    alert("Thank you for your message! We will get back to you soon.");
  };

  return (
    <div className="contact">
      <div className="container">
        {/* Hero Section */}
        <section className="contact-hero">
          <h1>Contact Us</h1>
          <p className="hero-subtitle">Get Your Free Estimate Today</p>
        </section>

        {/* Contact Content */}
        <section className="contact-content">
          <div className="contact-grid">
            {/* Contact Form */}
            <div className="contact-form-section">
              <h2>Request a Free Estimate</h2>
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="service">Service Needed</label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                  >
                    <option value="">Select a service</option>
                    <option value="kitchen-renovation">
                      Kitchen Renovation
                    </option>
                    <option value="bathroom-renovation">
                      Bathroom Renovation
                    </option>
                    <option value="tiling">Tiling Services</option>
                    <option value="roofing">Roofing & Gutters</option>
                    <option value="painting">Painting & Flooring</option>
                    <option value="boiler">
                      Boiler Installation & Repairs
                    </option>
                    <option value="general-construction">
                      General Construction
                    </option>
                    <option value="handyman">Handyman Services</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Project Details *</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Please describe your project in detail..."
                    required
                  />
                </div>

                <button type="submit" className="submit-button">
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div className="contact-info-section">
              <h2>Get in Touch</h2>

              <div className="contact-methods">
                <div className="contact-method">
                  <div className="contact-icon">📞</div>
                  <div className="contact-details">
                    <h3>Phone</h3>
                    <p>
                      <a href="tel:+1234567890">(123) 456-7890</a>
                    </p>
                    <span>Available 24/7 for emergencies</span>
                  </div>
                </div>

                <div className="contact-method">
                  <div className="contact-icon">✉️</div>
                  <div className="contact-details">
                    <h3>Email</h3>
                    <p>
                      <a href="mailto:info@alexnscontractor.com">
                        info@alexnscontractor.com
                      </a>
                    </p>
                    <span>We respond within 24 hours</span>
                  </div>
                </div>

                <div className="contact-method">
                  <div className="contact-icon">📍</div>
                  <div className="contact-details">
                    <h3>Service Area</h3>
                    <p>Queens, Brooklyn, NYC Metro</p>
                    <span>Free estimates within our service area</span>
                  </div>
                </div>
              </div>

              <div className="business-hours">
                <h3>Business Hours</h3>
                <div className="hours-list">
                  <div className="hours-item">
                    <span>Monday - Friday</span>
                    <span>7:00 AM - 6:00 PM</span>
                  </div>
                  <div className="hours-item">
                    <span>Saturday</span>
                    <span>8:00 AM - 4:00 PM</span>
                  </div>
                  <div className="hours-item">
                    <span>Sunday</span>
                    <span>Emergency Service Only</span>
                  </div>
                </div>
              </div>

              <div className="emergency-contact">
                <h3>Emergency Service</h3>
                <p>For urgent repairs and emergencies, call us anytime:</p>
                <a href="tel:+1234567890" className="emergency-button">
                  (123) 456-7890
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Service Area Map */}
        <section className="service-area">
          <h2>Our Service Area</h2>
          <div className="map-container">
            <div className="map-placeholder">
              <span>Service Area Map</span>
              <p>Queens, Brooklyn, and surrounding NYC areas</p>
            </div>
          </div>
          <div className="service-areas-list">
            <h3>Areas We Serve</h3>
            <div className="areas-grid">
              <div className="area-group">
                <h4>Queens</h4>
                <ul>
                  <li>Astoria</li>
                  <li>Long Island City</li>
                  <li>Jackson Heights</li>
                  <li>Flushing</li>
                  <li>Forest Hills</li>
                  <li>And more...</li>
                </ul>
              </div>
              <div className="area-group">
                <h4>Brooklyn</h4>
                <ul>
                  <li>Williamsburg</li>
                  <li>Park Slope</li>
                  <li>Bay Ridge</li>
                  <li>Bensonhurst</li>
                  <li>Sunset Park</li>
                  <li>And more...</li>
                </ul>
              </div>
              <div className="area-group">
                <h4>Manhattan</h4>
                <ul>
                  <li>Upper East Side</li>
                  <li>Upper West Side</li>
                  <li>Midtown</li>
                  <li>Downtown</li>
                  <li>And more...</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="contact-cta">
          <div className="cta-content">
            <h2>Ready to Start Your Project?</h2>
            <p>
              Get your free estimate today and see why thousands of NYC
              homeowners trust Alex NS Contractor.
            </p>
            <div className="cta-buttons">
              <a href="tel:+1234567890" className="cta-button primary">
                Call Now for Free Estimate
              </a>
              <a href="#contact-form" className="cta-button secondary">
                Fill Out Form Above
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Contact;
