
import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import {
  FaTicketAlt,
  FaClock,
  FaMoneyBillWave,
  FaExclamationCircle,
  FaCheckCircle,
  FaInfoCircle
} from "react-icons/fa";

function CancellationPolicyo() {
  return (
    <div className="cancellation-page">

      <section className="cancellation-hero">
        <Container>
          <h1>Cancellation Policy</h1>
          <p>
            Understand our cancellation and refund guidelines
            before booking your movie tickets.
          </p>
        </Container>
      </section>

      <Container className="cancellation-content">

        <div className="policy-intro">
          <h2>Our Cancellation Guidelines</h2>
          <p>
            At MovieNest, we understand that plans can change.
            Our cancellation policy is designed to make the
            ticket cancellation process simple and transparent.
          </p>
        </div>

        <Row className="g-4">

          <Col md={6}>
            <Card className="policy-card">
              <Card.Body>
                <FaClock className="policy-icon" />
                <h4>Cancellation Time</h4>
                <p>
                  Tickets can be cancelled up to 24 hours
                  before the scheduled movie showtime.
                  Requests made after this period may not
                  qualify for a refund.
                </p>
              </Card.Body>
            </Card>
          </Col>

          <Col md={6}>
            <Card className="policy-card">
              <Card.Body>
                <FaMoneyBillWave className="policy-icon" />
                <h4>Refund Policy</h4>
                <p>
                  Approved cancellations will be refunded
                  to the original payment method. Refund
                  processing may take 5–10 business days.
                </p>
              </Card.Body>
            </Card>
          </Col>

          <Col md={6}>
            <Card className="policy-card">
              <Card.Body>
                <FaTicketAlt className="policy-icon" />
                <h4>Ticket Cancellation</h4>
                <p>
                  Customers must provide their booking
                  reference number when requesting a
                  cancellation.
                </p>
              </Card.Body>
            </Card>
          </Col>

          <Col md={6}>
            <Card className="policy-card">
              <Card.Body>
                <FaExclamationCircle className="policy-icon" />
                <h4>Non-Refundable Tickets</h4>
                <p>
                  Tickets cancelled less than 24 hours
                  before showtime and tickets that have
                  already been used are not eligible
                  for refunds under this sample policy.
                </p>
              </Card.Body>
            </Card>
          </Col>

        </Row>

        <section className="cancellation-steps">
          <h2>How to Cancel Your Booking</h2>

          <div className="step-item">
            <FaCheckCircle />
            <div>
              <h5>Step 1: Visit My Account</h5>
              <p>Log in and open your MovieNest account.</p>
            </div>
          </div>

          <div className="step-item">
            <FaCheckCircle />
            <div>
              <h5>Step 2: Find Your Booking</h5>
              <p>Select the movie ticket you want to cancel.</p>
            </div>
          </div>

          <div className="step-item">
            <FaCheckCircle />
            <div>
              <h5>Step 3: Request Cancellation</h5>
              <p>Click the cancellation option and confirm your request.</p>
            </div>
          </div>

          <div className="step-item">
            <FaCheckCircle />
            <div>
              <h5>Step 4: Receive Your Refund</h5>
              <p>Eligible refunds will be processed to your original payment method.</p>
            </div>
          </div>
        </section>

        <section className="policy-note">
          <FaInfoCircle />
          <div>
            <h5>Important Information</h5>
            <p>
              Please review your booking details carefully before
              completing payment. MovieNest may update this policy
              when necessary.
            </p>
          </div>
        </section>

        <section className="cancellation-contact">
          <h2>Need Help With a Cancellation?</h2>
          <p>
            Our support team is available to assist you with
            questions about cancellations and refunds.
          </p>
          <h5>Contact MovieNest Support</h5>
          <p>Email: support@movienest.com</p>
        </section>

      </Container>
    </div>
  );
}

export default CancellationPolicyo;
