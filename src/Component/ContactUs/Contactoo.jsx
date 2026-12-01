
import React, { useState } from 'react';

import {
  FaFilm,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaClock,
  FaUser,
  FaTag,
  FaCommentAlt,
  FaPaperPlane,
  FaTicketAlt,
  FaComments,
  FaCreditCard,
  FaHeadset,
  FaArrowRight
} from 'react-icons/fa';

function Contactoo() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

    setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);

    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    });
  };

  return (
    <div className="contact-page">

      {/* Hero Section */}
      <section className="contact-hero">
        <div className="contact-hero-content">
          <span className="contact-tag">CONTACT US</span>

          <h1>
            We'd Love to
            <span>Hear From You</span>
          </h1>

          <p>
            Have questions or need assistance? We're here to make
            <br />
            your movie experience smooth, simple and enjoyable.
          </p>
        </div>
      </section>

      {/* Contact Information and Form */}
      <section className="contact-main">

        <div className="contact-info-card">
          <h2>Get in Touch</h2>

          <p className="contact-description">
            Have something on your mind? Reach out to us through
            any of the channels below.
          </p>

          <div className="contact-info-list">

            <div className="contact-info-item">
              <div className="contact-info-icon">
                <FaEnvelope />
              </div>
              <div>
                <h3>Email Address</h3>
                <p>support@movienest.com</p>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-info-icon">
                <FaPhone />
              </div>
              <div>
                <h3>Phone Number</h3>
                <p>+234 904 241 4897</p>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-info-icon">
                <FaMapMarkerAlt />
              </div>
              <div>
                <h3>Our Location</h3>
                <p>Lagos, Nigeria</p>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-info-icon">
                <FaClock />
              </div>
              <div>
                <h3>Working Hours</h3>
                <p>Monday - Saturday: 9 AM - 6 PM</p>
              </div>
            </div>

          </div>
        </div>

        {/* Contact Form */}
        <div className="contact-form-card">
          <h2>Send Us a Message</h2>

          <p className="contact-description">
            Fill out the form below and our support team will get back
            to you as soon as possible.
          </p>

          <form onSubmit={handleSubmit}>

            <div className="contact-input-grid">

              <div className="contact-input-box">
                <FaUser />
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-input-box">
                <FaEnvelope />
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-input-box">
                <FaPhone />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>

              <div className="contact-input-box">
                <FaTag />

                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                >
                  <option value="" disabled>Subject</option>
                  <option value="Booking Assistance">Booking Assistance</option>
                  <option value="General Enquiries">General Enquiries</option>
                  <option value="Payment Support">Payment Support</option>
                  <option value="Technical Support">Technical Support</option>
                  <option value="Other">Other</option>
                </select>
              </div>

            </div>

            <div className="contact-message-box">
              <FaCommentAlt />

              <textarea
                name="message"
                placeholder="Your Message..."
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <button type="submit" className="contact-submit-btn">
              <FaPaperPlane />
              Send Message
            </button>

            {submitted && (
              <p className="contact-success">
                Thank you for contacting MovieNest!
                Your message has been recorded in this demo.
              </p>
            )}

          </form>
        </div>

      </section>

      {/* Support Section */}
      <section className="contact-support">

        <div className="contact-support-heading">
          <h2>How Can We Help You?</h2>

          <div className="contact-faq-link">
            <div>
              <h3>Looking for Quick Answers?</h3>
              <p>
                You might find what you're looking for in our
                frequently asked questions.
              </p>
            </div>

            <a href="/faqs">
              Explore FAQs <FaArrowRight />
            </a>
          </div>
        </div>

        <div className="contact-support-grid">

          <div className="contact-support-card">
            <FaTicketAlt />
            <h3>Booking Assistance</h3>
            <p>
              Need help booking your movie tickets?
              We're here to assist.
            </p>
          </div>

          <div className="contact-support-card">
            <FaComments />
            <h3>General Enquiries</h3>
            <p>
              Have questions about MovieNest?
              Send them our way.
            </p>
          </div>

          <div className="contact-support-card">
            <FaCreditCard />
            <h3>Payment Support</h3>
            <p>
              Experiencing payment or transaction issues?
              Let us help.
            </p>
          </div>

          <div className="contact-support-card">
            <FaHeadset />
            <h3>Technical Support</h3>
            <p>
              Having trouble using our platform?
              We're ready to help.
            </p>
          </div>

        </div>
      </section>

      {/* Bottom Banner */}
      <section className="contact-bottom-banner">

        <div className="contact-banner-film">
          <FaFilm />
        </div>

        <div className="contact-banner-content">
          <h2>Your Movie Experience Matters!</h2>

          <p>
            We're always happy to hear from you. Let us know how we can
            make your next cinema experience even better.
          </p>

          <h3>
            MovieNest – Where Every Movie Moment Matters.
          </h3>
        </div>

        <div className="contact-banner-decoration">
          <FaFilm />
        </div>

      </section>

    </div>
  );
}

export default Contactoo;
