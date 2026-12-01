import React from "react";
import { FaArrowRight } from "react-icons/fa";
import { GiPopcorn } from "react-icons/gi";
function OurServices() {
  const services = [
    {
      title: "Movie Discovery",
      description:
        "Discover movies across different genres, from action and comedy to drama, thriller, and more.",
      image:
        "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=500",
    },
    {
      title: "Smart Movie Search",
      description:
        "Find movies easily by searching for titles, genres, or your favourite actors.",
      image:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=500",
    },
    {
      title: "Movie Ratings and Reviews",
      description:
        "Explore ratings and reviews to help you decide what to watch next.",
      image:
        "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=500",
    },
    {
      title: "Personal Watchlist",
      description:
        "Keep track of movies you want to watch and build a collection of your favourites.",
      image:
        "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=500",
    },
    {
      title: "Trending and Upcoming Movies",
      description:
        "Stay updated with popular releases and movies everyone is talking about.",
      image:
        "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=500",
    },
  ];

  return (
    <div className="services-page bg-white">

      {/* Our Services Section */}

      <section className="services-section">

        <div className="heading text-black">
          <h2>Our Services</h2>

          <p className="text-black"> 
            Everything you need for the ultimate movie experience,
            all in one place.
          </p>
        </div>

        <div className="service-list">

          {services.map((service, index) => (
            <div className="service-card" key={index}>

              <img
                src={service.image}
                alt={service.title}
              />

              <div className="service-info">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>

              <div className="arrow">
                <FaArrowRight />
              </div>

            </div>
          ))}

        </div>

      </section>

      {/* Bottom Section */}

      <section className="cta-section">

        <div className="cta-text">

          <h2>Ready to Find Your Next Movie?</h2>

          <p>
            Your next favourite movie is just a search away.
            Explore MovieNest and make every movie night worth remembering.
          </p>

          <button>
            Explore Movies <FaArrowRight />
          </button>

        </div>

        <div className="popcorn">
          <GiPopcorn />
        </div>

      </section>

    </div>
  );
}

export default OurServices
