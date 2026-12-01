
import React, { useState } from 'react';


import {
  FaFilm,
  FaSearch,
  FaQuestionCircle,
  FaTicketAlt,
  FaClock,
  FaCreditCard,
  FaUser,
  FaChevronDown,
  FaChevronRight,
  FaChevronUp,
  FaArrowRight
} from 'react-icons/fa';

const faqData = [
  {
    category: 'General',
    icon: <FaQuestionCircle />,
    questions: [
      {
        question: 'What is MovieNest?',
        answer: 'MovieNest is a movie discovery platform where users can explore movies, discover upcoming releases, check showtimes and book movie tickets.'
      },
      {
        question: 'How can I find movies currently showing?',
        answer: 'Visit the Now Showing page to explore movies currently available in cinemas. You can view movie details and available showtimes.'
      },
      {
        question: 'Can I see upcoming movie releases?',
        answer: 'Yes! Visit our Coming Soon page to discover upcoming movies and stay updated on their expected release dates.'
      },
      {
        question: 'Does MovieNest provide movie ratings and reviews?',
        answer: 'Yes. You can explore movie ratings and reviews to learn more about movies before deciding what to watch.'
      }
    ]
  },
  {
    category: 'Booking and Tickets',
    icon: <FaTicketAlt />,
    questions: [
      {
        question: 'How can I book a movie ticket?',
        answer: 'Select a movie from the Now Showing page, choose your preferred cinema and showtime, select your seats and proceed to payment to complete your booking.'
      },
      {
        question: 'Can I choose my preferred seat?',
        answer: 'Yes. Where seat selection is available, you can choose your preferred seats before completing your booking.'
      },
      {
        question: 'How will I receive my ticket after booking?',
        answer: 'After a successful booking, your ticket confirmation will be displayed. You can also check your booking details through your account.'
      },
      {
        question: 'Can I book tickets in advance?',
        answer: 'Yes. You can book tickets in advance for movies and showtimes that are already available for booking.'
      }
    ]
  },
  {
    category: 'Showtimes and Cinemas',
    icon: <FaClock />,
    questions: [
      {
        question: 'How do I check movie showtimes?',
        answer: 'Visit the Showtime page, select your preferred movie and cinema, and check the available screening times.'
      },
      {
        question: 'How can I find a cinema near me?',
        answer: 'Visit the Cinema page to explore available cinema locations and find the location that is most convenient for you.'
      },
      {
        question: 'Are movie showtimes updated regularly?',
        answer: 'Yes. Movie showtimes are updated as new schedules become available. We recommend checking before making a booking.'
      }
    ]
  },
  {
    category: 'Payments',
    icon: <FaCreditCard />,
    questions: [
      {
        question: 'Can I cancel my movie booking?',
        answer: 'Cancellation depends on the cinema and the booking conditions. Please review the cancellation policy before completing your purchase.'
      },
      {
        question: 'Can I get a refund for a cancelled ticket?',
        answer: 'Refund eligibility depends on the applicable cancellation policy and the circumstances of the cancellation.'
      },
      {
        question: 'What payment methods are accepted?',
        answer: 'Available payment methods will be displayed during checkout. Select your preferred option to complete your booking.'
      }
    ]
  },
  {
    category: 'Account and Support',
    icon: <FaUser />,
    questions: [
      {
        question: 'Do I need an account to use MovieNest?',
        answer: 'You can explore movies and browse information without an account. However, some booking and account features may require you to sign in.'
      },
      {
        question: 'How can I contact MovieNest support?',
        answer: 'Visit our Contact Us page to find ways to reach our support team. We will be happy to assist you with your questions.'
      }
    ]
  }
];

const categories = [
  { name: 'General', icon: <FaQuestionCircle /> },
  { name: 'Booking and Tickets', icon: <FaTicketAlt /> },
  { name: 'Showtimes and Cinemas', icon: <FaClock /> },
  { name: 'Payments', icon: <FaCreditCard /> },
  { name: 'Account and Support', icon: <FaUser /> }
];

function FAQs() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [openQuestions, setOpenQuestions] = useState({});

  const toggleQuestion = (id) => {
    setOpenQuestions((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const filteredData = faqData
    .filter((section) => {
      return activeCategory === 'All' || section.category === activeCategory;
    })
    .map((section) => ({
      ...section,
      questions: section.questions.filter((item) => {
        return (
          item.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
          item.answer.toLowerCase().includes(searchTerm.toLowerCase())
        );
      })
    }))
    .filter((section) => section.questions.length > 0);

  return (
    <div className="faqs-page">

      {/* Navbar */}
      <nav className="faq-navbar">
        <a href="/" className="faq-logo">
          <FaFilm />
          <span>Movie<span>Nest</span></span>
        </a>

       

        <div className="faq-nav-right">
          <FaSearch className="nav-search-icon" />
          <a href="/booking" className="faq-book-btn">
            Book Tickets
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="faq-hero">
        <div className="faq-hero-content">
          <span className="faq-tag">FAQs</span>

          <h1>
            Frequently Asked
            <span>Questions</span>
          </h1>

          <p>
            Find answers to common questions about movie bookings,
            <br />
            tickets, showtimes and your MovieNest experience.
          </p>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="faq-main">

        {/* Search Bar */}
        <div className="faq-search">
          <FaSearch />
          <input
            type="text"
            placeholder="Search for questions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button onClick={() => setActiveCategory('All')}>
            Search
          </button>
        </div>

        {/* Category Buttons */}
        <div className="faq-categories">
          {categories.map((category) => (
            <button
              key={category.name}
              className={
                activeCategory === category.name ||
                (activeCategory === 'All' && category.name === 'General')
                  ? 'faq-category active'
                  : 'faq-category'
              }
              onClick={() =>
                setActiveCategory(
                  activeCategory === category.name ? 'All' : category.name
                )
              }
            >
              {category.icon}
              <span>{category.name === 'Showtimes and Cinemas'
                ? 'Showtimes & Cinemas'
                : category.name === 'Account and Support'
                ? 'Account & Support'
                : category.name === 'Booking and Tickets'
                ? 'Booking & Tickets'
                : category.name}
              </span>
            </button>
          ))}
        </div>

        {/* FAQ Sections */}
        <div className="faq-grid">
          {filteredData.map((section) => (
            <div className="faq-card" key={section.category}>

              <div className="faq-card-heading">
                <div className="faq-card-title">
                  {section.icon}
                  <h2>{section.category}</h2>
                </div>
                <FaChevronDown className="faq-heading-arrow" />
              </div>

              <div className="faq-questions">
                {section.questions.map((item) => {
                  const questionId = `${section.category}-${item.question}`;
                  const isOpen = openQuestions[questionId];

                  return (
                    <div className="faq-item" key={questionId}>
                      <button
                        className="faq-question"
                        onClick={() => toggleQuestion(questionId)}
                      >
                        <span>{item.question}</span>
                        {isOpen ? <FaChevronUp /> : <FaChevronRight />}
                      </button>

                      {isOpen && (
                        <div className="faq-answer">
                          {item.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

            </div>
          ))}

          {filteredData.length === 0 && (
            <div className="faq-no-results">
              <FaSearch />
              <h3>No questions found</h3>
              <p>Try searching with a different keyword.</p>
            </div>
          )}
        </div>
      </section>

      {/* Contact Section */}
      <section className="faq-contact">
        <div className="faq-contact-icon">
          <FaFilm />
        </div>

        <div className="faq-contact-text">
          <h2>Still Have Questions?</h2>
          <p>
            We're here to make your movie experience simple, enjoyable
            <br />
            and stress-free. Get in touch with our support team.
          </p>
        </div>

        <a href="/contact" className="faq-contact-btn">
          Contact Us <FaArrowRight />
        </a>

        <div className="faq-contact-decoration">
          <FaFilm />
        </div>
      </section>

    </div>
  );
}

export default FAQs;
