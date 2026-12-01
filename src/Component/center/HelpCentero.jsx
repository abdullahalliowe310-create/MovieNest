
import React from "react";
import { Container, Row, Col, Card, Form, Button } from "react-bootstrap";
import {
  FaSearch,
  FaTicketAlt,
  FaCreditCard,
  FaUserCircle,
  FaFilm,
  FaQuestionCircle,
  FaHeadset,
  FaArrowRight,
  FaEnvelope,
  FaPhoneAlt
} from "react-icons/fa";

function HelpCentero() {
  const helpCategories = [
    {
      icon: <FaTicketAlt />,
      title: "Booking Assistance",
      description: "Get help with booking movie tickets and managing reservations."
    },
    {
      icon: <FaCreditCard />,
      title: "Payment & Refunds",
      description: "Find answers about payments, failed transactions and refunds."
    },
    {
      icon: <FaUserCircle />,
      title: "My Account",
      description: "Learn how to manage your account and update your details."
    },
    {
      icon: <FaFilm />,
      title: "Movies & Showtimes",
      description: "Get information about movies, cinema locations and showtimes."
    },
    {
      icon: <FaQuestionCircle />,
      title: "General Questions",
      description: "Find answers to other questions about MovieNest."
    },
    {
      icon: <FaHeadset />,
      title: "Technical Support",
      description: "Get assistance with website errors and technical problems."
    }
  ];

  const questions = [
    {
      question: "How do I book a movie ticket?",
      answer: "Browse the available movies, select your preferred movie, choose a cinema and showtime, then follow the booking process."
    },
    {
      question: "How can I cancel my booking?",
      answer: "Visit My Account, locate your booking and follow the cancellation instructions. Please check our cancellation policy for eligibility."
    },
    {
      question: "How do I check available showtimes?",
      answer: "Visit the Now Showing page, select a movie and view the available showtimes."
    },
    {
      question: "What should I do if my payment fails?",
      answer: "Check your payment details and transaction status. If the problem continues, contact our support team."
    },
    {
      question: "Can I update my account information?",
      answer: "Yes. Visit the My Account section to manage your personal information."
    }
  ];

  const [search, setSearch] = React.useState("");
  const [openQuestion, setOpenQuestion] = React.useState(null);

  const filteredQuestions = questions.filter((item) =>
    item.question.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="help-center-page">

      {/* Hero Section */}
      <section className="help-hero">
        <Container>
          <h1>How Can We Help You?</h1>
          <p>
            Welcome to the MovieNest Help Center.
            Find answers and get the support you need.
          </p>

          <div className="help-search">
            <FaSearch />
            <Form.Control
              type="text"
              placeholder="Search for help..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <Button>Search</Button>
          </div>
        </Container>
      </section>

      <Container className="help-content">

        {/* Help Categories */}
        <section className="help-categories">
          <div className="help-heading">
            <h2>How Can We Assist You?</h2>
            <p>
              Explore our help categories to find the information
              you are looking for.
            </p>
          </div>

          <Row className="g-4">
            {helpCategories.map((category, index) => (
              <Col md={4} key={index}>
                <Card className="help-card">
                  <Card.Body>
                    <div className="help-icon">
                      {category.icon}
                    </div>

                    <h4>{category.title}</h4>
                    <p>{category.description}</p>

                    <a href="/contact">
                      Get Help <FaArrowRight />
                    </a>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </section>

        {/* FAQ Section */}
        <section className="help-faq">
          <div className="help-heading">
            <h2>Frequently Asked Questions</h2>
            <p>
              Find quick answers to some of the most common questions.
            </p>
          </div>

          {filteredQuestions.length > 0 ? (
            filteredQuestions.map((item, index) => (
              <div className="help-faq-item" key={index}>
                <div
                  className="help-question"
                  onClick={() =>
                    setOpenQuestion(openQuestion === index ? null : index)
                  }
                >
                  <h5>{item.question}</h5>
                  <span>
                    {openQuestion === index ? "−" : "+"}
                  </span>
                </div>

                {openQuestion === index && (
                  <p className="help-answer">{item.answer}</p>
                )}
              </div>
            ))
          ) : (
            <p className="help-no-result">
              No matching questions found. Try another search.
            </p>
          )}
        </section>

        {/* Contact Support */}
        <section className="help-contact">
          <div className="help-contact-icon">
            <FaHeadset />
          </div>

          <h2>Still Need Help?</h2>
          <p>
            Can't find the answer you're looking for?
            Our support team is ready to assist you.
          </p>

          <div className="help-contact-details">
            <span><FaEnvelope /> support@movienest.com</span>
            <span><FaPhoneAlt /> +234 800 000 0000</span>
          </div>

          <Button className="help-contact-button">
            Contact Support <FaArrowRight />
          </Button>
        </section>

      </Container>
    </div>
  );
}

export default HelpCentero;
