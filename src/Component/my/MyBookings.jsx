
import React, { useState } from "react";
import { Container, Row, Col, Card, Button, Badge } from "react-bootstrap";
import {
  FaTicketAlt,
  FaCalendarAlt,
  FaClock,
  FaMapMarkerAlt,
  FaCheckCircle,
  FaTimesCircle,
  FaFilm
} from "react-icons/fa";

function MyBookings() {
  const [activeTab, setActiveTab] = useState("Upcoming");

  const [bookings, setBookings] = useState([
    {
      id: "MN10245",
      movie: "Avengers: Endgame",
      date: "December 05, 2026",
      time: "04:30 PM",
      cinema: "MovieNest - Ikeja",
      seats: "A3, A4",
      price: "₦8,000",
      status: "Upcoming",
      image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800"
    },
    {
      id: "MN10246",
      movie: "Spider-Man: No Way Home",
      date: "December 10, 2026",
      time: "06:00 PM",
      cinema: "MovieNest - Lekki",
      seats: "B5, B6",
      price: "₦10,000",
      status: "Upcoming",
      image: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=800"
    },
    {
      id: "MN10247",
      movie: "The Batman",
      date: "November 20, 2026",
      time: "02:00 PM",
      cinema: "MovieNest - Surulere",
      seats: "C2, C3",
      price: "₦7,000",
      status: "Completed",
      image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=800"
    }
  ]);

  const cancelBooking = (id) => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this booking?"
    );

    if (confirmCancel) {
      setBookings(
        bookings.map((booking) =>
          booking.id === id
            ? { ...booking, status: "Cancelled" }
            : booking
        )
      );
    }
  };

  const filteredBookings = bookings.filter(
    (booking) => booking.status === activeTab
  );

  return (
    <div className="my-bookings-page">

      <section className="bookings-hero">
        <Container>
          <h1>My Bookings</h1>
          <p>
            Keep track of your movie tickets and manage
            all your cinema reservations in one place.
          </p>
        </Container>
      </section>

      <Container className="bookings-content">

        <Row className="g-4 booking-summary">

          <Col md={4}>
            <Card className="summary-card">
              <Card.Body>
                <FaTicketAlt />
                <div>
                  <h3>{bookings.length}</h3>
                  <p>Total Bookings</p>
                </div>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="summary-card">
              <Card.Body>
                <FaClock />
                <div>
                  <h3>
                    {bookings.filter(b => b.status === "Upcoming").length}
                  </h3>
                  <p>Upcoming</p>
                </div>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="summary-card">
              <Card.Body>
                <FaCheckCircle />
                <div>
                  <h3>
                    {bookings.filter(b => b.status === "Completed").length}
                  </h3>
                  <p>Completed</p>
                </div>
              </Card.Body>
            </Card>
          </Col>

        </Row>

        <section className="booking-history">

          <div className="booking-heading">
            <h2>Booking History</h2>
            <p>View and manage all your movie reservations.</p>
          </div>

          <div className="booking-tabs">

            {["Upcoming", "Completed", "Cancelled"].map((tab) => (
              <button
                key={tab}
                className={activeTab === tab ? "active" : ""}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
                <span>
                  {bookings.filter(b => b.status === tab).length}
                </span>
              </button>
            ))}

          </div>

          {filteredBookings.length > 0 ? (
            filteredBookings.map((booking) => (

              <Card className="booking-card" key={booking.id}>
                <Row className="g-0">

                  <Col md={3}>
                    <img
                      src={booking.image}
                      alt={booking.movie}
                      className="booking-image"
                    />
                  </Col>

                  <Col md={9}>
                    <Card.Body>

                      <div className="booking-top">
                        <div>
                          <h4>{booking.movie}</h4>
                          <p className="booking-id">
                            Booking ID: {booking.id}
                          </p>
                        </div>

                        <Badge
                          bg={
                            booking.status === "Upcoming"
                              ? "success"
                              : booking.status === "Completed"
                              ? "secondary"
                              : "danger"
                          }
                        >
                          {booking.status}
                        </Badge>
                      </div>

                      <Row className="booking-details">

                        <Col md={6}>
                          <p>
                            <FaCalendarAlt />
                            {booking.date}
                          </p>

                          <p>
                            <FaClock />
                            {booking.time}
                          </p>

                          <p>
                            <FaMapMarkerAlt />
                            {booking.cinema}
                          </p>
                        </Col>

                        <Col md={6}>
                          <p>
                            <FaFilm />
                            Seats: {booking.seats}
                          </p>

                          <p>
                            <FaTicketAlt />
                            Total: {booking.price}
                          </p>
                        </Col>

                      </Row>

                      <div className="booking-actions">

                        {booking.status === "Upcoming" && (
                          <Button
                            className="cancel-booking"
                            onClick={() => cancelBooking(booking.id)}
                          >
                            <FaTimesCircle /> Cancel Booking
                          </Button>
                        )}

                        {booking.status === "Completed" && (
                          <span className="completed-message">
                            <FaCheckCircle /> Movie Attended
                          </span>
                        )}

                        {booking.status === "Cancelled" && (
                          <span className="cancelled-message">
                            <FaTimesCircle /> Booking Cancelled
                          </span>
                        )}

                      </div>

                    </Card.Body>
                  </Col>

                </Row>
              </Card>

            ))
          ) : (
            <div className="empty-bookings">
              <FaTicketAlt />
              <h4>No {activeTab} Bookings</h4>
              <p>
                You don't have any {activeTab.toLowerCase()} movie
                bookings at the moment.
              </p>
            </div>
          )}

        </section>

      </Container>
    </div>
  );
}

export default MyBookings;
