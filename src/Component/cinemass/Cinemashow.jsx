
import React from "react";
import {
  FaArrowRight,
  FaLocationDot,
  FaTicket,
  FaCouch,
  FaWifi,
  FaUtensils,
  FaCar
} from "react-icons/fa6";

function CinemaShow() {

  const cinemas = [
    {
      name: "MovieNest Ikeja",
      location: "Ikeja, Lagos",
      image:
        "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600",
      description:
        "Enjoy the latest movies in a comfortable and modern cinema.",
    },
    {
      name: "MovieNest Lekki",
      location: "Lekki, Lagos",
      image:
        "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=600",
      description:
        "Experience entertainment with premium screens and comfortable seats.",
    },
    {
      name: "MovieNest Abuja",
      location: "Abuja, Nigeria",
      image:
        "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=600",
      description:
        "Enjoy an exciting movie experience with friends and family.",
    },
  ];

  return (
    <div className="cinema-page bg-white text-black">

      {/* Hero Section */}

      <section className="cinema-hero">

        <div className="cinema-hero-text">

          <h1>
            Find Your <span>Perfect Cinema</span>
          </h1>

          <p>
            Discover amazing cinema locations, enjoy comfortable
            seating, and experience your favourite movies on the big screen.
          </p>

          <button>
            Explore Cinemas <FaArrowRight />
          </button>

        </div>

        <div className="cinema-hero-image">
          <img
            src="https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=800"
            alt="Cinema auditorium"
          />
        </div>

      </section>

      {/* Featured Cinemas */}

      <section className="featured-cinemas">

        <div className="cinema-heading text-black">

          <div>
            <h2>Our Cinemas</h2>

            <p>
              Explore our cinema locations and find the perfect
              place to enjoy your favourite movies.
            </p>
          </div>

          <button className="cinema-view">
            View All <FaArrowRight />
          </button>

        </div>

        <div className="cinema-list">

          {cinemas.map((cinema, index) => (
            <div className="cinema-card" key={index}>

              <img src={cinema.image} alt={cinema.name} />

              <div className="cinema-info">

                <h3>{cinema.name}</h3>

                <p className="cinema-location">
                  <FaLocationDot /> {cinema.location}
                </p>

                <p>{cinema.description}</p>

                <button>
                  Explore Cinema <FaArrowRight />
                </button>

              </div>

            </div>
          ))}

        </div>

      </section>

      {/* Cinema Facilities */}

      <section className="cinema-facilities">

        <div className="cinema-heading">
          <div>
            <h2>Our Cinema Facilities</h2>

            <p>
              Everything you need for a comfortable and
              enjoyable movie experience.
            </p>
          </div>
        </div>

        <div className="facility-list">

          <div className="facility-card">
            <FaCouch />
            <h3>Comfortable Seating</h3>
            <p>Relax and enjoy movies with comfortable cinema seats.</p>
          </div>

          <div className="facility-card">
            <FaTicket />
            <h3>Easy Ticket Booking</h3>
            <p>Enjoy a simple and convenient ticket booking experience.</p>
          </div>

          <div className="facility-card">
            <FaWifi />
            <h3>Free Wi-Fi</h3>
            <p>Stay connected while enjoying your cinema visit.</p>
          </div>

          <div className="facility-card">
            <FaUtensils />
            <h3>Food and Drinks</h3>
            <p>Enjoy snacks and refreshments during your movie time.</p>
          </div>

          <div className="facility-card">
            <FaCar />
            <h3>Parking Space</h3>
            <p>Convenient parking for a stress-free cinema visit.</p>
          </div>

        </div>

      </section>

      {/* Bottom Section */}

      <section className="cinema-cta">

        <div>
          <h2>Ready for the Big Screen?</h2>

          <p>
            Find your nearest cinema, choose your favourite movie,
            and make your next movie experience unforgettable.
          </p>

          <button>
            Book Your Ticket <FaArrowRight />
          </button>
        </div>

        <div className="cinema-cta-icon">
          <FaTicket />
        </div>

      </section>

    </div>
  );
}

export default CinemaShow;
