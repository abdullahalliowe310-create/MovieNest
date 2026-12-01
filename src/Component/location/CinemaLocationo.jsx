
import React from "react";
import { Container, Row, Col, Card, Button, Form } from "react-bootstrap";
import {
  FaMapMarkerAlt,
  FaClock,
  FaTicketAlt,
  FaSearch,
  FaArrowRight
} from "react-icons/fa";


const cinemas = [
  {
    name: "MovieNest - Ikeja",
    location: "Ikeja, Lagos State, Nigeria",
    hours: "10:00 AM - 10:00 PM",
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800",
    facilities: "Comfortable Halls • Snacks • Online Booking"
  },
  {
    name: "MovieNest - Lekki",
    location: "Lekki, Lagos State, Nigeria",
    hours: "10:00 AM - 11:00 PM",
    image: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=800",
    facilities: "Premium Screens • Snacks • Comfortable Seats"
  },
  {
    name: "MovieNest - Surulere",
    location: "Surulere, Lagos State, Nigeria",
    hours: "10:00 AM - 10:00 PM",
    image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=800",
    facilities: "Modern Screens • Family Friendly • Refreshments"
  }
];

function CinemaLocationo() {
  const [search, setSearch] = React.useState("");

  const filteredCinemas = cinemas.filter((cinema) =>
    cinema.name.toLowerCase().includes(search.toLowerCase()) ||
    cinema.location.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="cinema-location-page">

      <section className="cinema-hero">
        <Container>
          <h1>Find a Cinema Near You</h1>
          <p>
            Discover our cinema locations and enjoy your
            favourite movies on the big screen.
          </p>
        </Container>
      </section>

      <Container className="cinema-content">

        <div className="cinema-heading">
          <h2>Our Cinema Locations</h2>
          <p>
            Find the nearest cinema and get ready for an
            unforgettable movie experience.
          </p>
        </div>

        <div className="cinema-search">
          <FaSearch />
          <Form.Control
            type="text"
            placeholder="Search by cinema name or location..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <Row>
          {filteredCinemas.length > 0 ? (
            filteredCinemas.map((cinema, index) => (
              <Col md={4} key={index} className="mb-4">
                <Card className="cinema-card">

                  <Card.Img
                    variant="top"
                    src={cinema.image}
                  />

                  <Card.Body>
                    <h4>{cinema.name}</h4>

                    <p className="cinema-info">
                      <FaMapMarkerAlt />
                      {cinema.location}
                    </p>

                    <p className="cinema-info">
                      <FaClock />
                      {cinema.hours}
                    </p>

                    <p className="cinema-facilities">
                      {cinema.facilities}
                    </p>

                    <Button className="cinema-button">
                      View Showtime <FaArrowRight />
                    </Button>

                  </Card.Body>
                </Card>
              </Col>
            ))
          ) : (
            <Col>
              <p className="no-cinema">
                No cinema location found.
              </p>
            </Col>
          )}
        </Row>

        <section className="cinema-booking">
          <div>
            <h2>Ready for Your Next Movie?</h2>
            <p>
              Choose your preferred cinema, explore available
              movies and book your tickets today.
            </p>
          </div>

          <Button className="booking-button">
            <FaTicketAlt /> Book Your Tickets
          </Button>
        </section>

      </Container>
    </div>
  );
}

export default CinemaLocationo;
