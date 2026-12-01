
import React from 'react';
import {
  
  FaFilm,
  FaChair,
  FaCreditCard,
  FaCheckCircle,
  FaHeadset,
  FaQuestionCircle,
  FaArrowRight
} from 'react-icons/fa';

const BookingAssistance = () => {
  const bookingSteps = [
    {
      icon: <FaFilm />,
      title: 'Choose Your Movie',
      description: 'Browse our movies and select the one you want to watch.'
    },
    {
      icon: <FaChair />,
      title: 'Select Your Seats',
      description: 'Choose your preferred seats from the available options.'
    },
    {
      icon: <FaCreditCard />,
      title: 'Make Payment',
      description: 'Complete your booking using your preferred payment method.'
    },
    {
      icon: <FaCheckCircle />,
      title: 'Get Your Ticket',
      description: 'Receive your booking confirmation and movie ticket.'
    }
  ];

  const bookingIssues = [
    {
      title: 'Payment Problems',
      description: 'Having trouble completing your payment? Contact our support team for assistance.'
    },
    {
      title: 'Booking Confirmation',
      description: 'If you have not received your confirmation, check your email or contact us.'
    },
    {
      title: 'Wrong Booking Details',
      description: 'Need help with incorrect movie, date, or seat details? We are here to help.'
    },
    {
      title: 'Ticket Issues',
      description: 'Having trouble accessing your ticket? Our team can help you retrieve it.'
    }
  ];

  return (
    <div className="booking-assistance">

      <section className="booking-hero">
        <div className="booking-hero-content">
          <span className="booking-label">CUSTOMER SUPPORT</span>
          <h1>Booking Assistance</h1>
          <p>
            Need help with your movie booking?
            Find the support you need to enjoy a smooth cinema experience.
          </p>

          <a href="#booking-guide" className="booking-hero-btn">
            Get Started <FaArrowRight />
          </a>
        </div>
      </section>

      <section className="booking-guide" id="booking-guide">
        <div className="booking-heading">
          <span>HOW IT WORKS</span>
          <h2>How to Book a Movie</h2>
          <p>Follow these simple steps to book your movie tickets.</p>
        </div>

        <div className="booking-steps">
          {bookingSteps.map((step, index) => (
            <div className="booking-step-card" key={index}>
              <div className="booking-step-icon">
                {step.icon}
              </div>

              <span className="step-number">STEP 0{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="booking-problems">
        <div className="booking-heading">
          <span>WE ARE HERE TO HELP</span>
          <h2>Common Booking Issues</h2>
          <p>Find help with some common problems during the booking process.</p>
        </div>

        <div className="booking-issues">
          {bookingIssues.map((issue, index) => (
            <div className="booking-issue-card" key={index}>
              <FaQuestionCircle className="issue-icon" />
              <h3>{issue.title}</h3>
              <p>{issue.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="booking-support">
        <div className="support-icon">
          <FaHeadset />
        </div>

        <h2>Still Need Help?</h2>
        <p>
          Our support team is ready to assist you with your
          booking questions and concerns.
        </p>

        <a href="/contact" className="support-btn">
          Contact Support <FaArrowRight />
        </a>
      </section>

    </div>
  );
};

export default BookingAssistance;
