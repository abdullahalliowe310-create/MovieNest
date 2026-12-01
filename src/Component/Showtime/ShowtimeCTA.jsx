import React from "react";
import { FaArrowRight } from "react-icons/fa6";
import { GiPopcorn } from "react-icons/gi";
function ShowtimeCTA() {

  return (
    <section className="showtime-cta">

      <div className="showtime-cta-text">

        <h2>Your Movie Experience Starts Here!</h2>

        <p>
          Don't miss out on the movies everyone is talking about.
          Find a showtime and book your seat today.
        </p>

        <button>
          Book Your Ticket <FaArrowRight />
        </button>

      </div>

      <div className="showtime-popcorn">
        <GiPopcorn />
      </div>

    </section>
  );
}

export default ShowtimeCTA;
