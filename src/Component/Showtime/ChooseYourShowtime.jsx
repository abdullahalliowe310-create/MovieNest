
import React from "react";

import { FaFilm, FaCalendarAlt, FaSearch } from "react-icons/fa";

function ChooseYourShowtime() {

  return (
    <section className="find-showtime">

      <div className="find-text">

        <h2>Find Your Perfect Showtime</h2>

        <p>
          Pick your preferred movie, choose a convenient time,
          and get ready for the big screen.
        </p>

      </div>

      <div className="showtime-form">

        <div className="select-box">

          <FaFilm />

          <select defaultValue="">
            <option value="" disabled>Select Movie</option>
            <option>Spider-Man No Way Home</option>
            <option>Inception</option>
            <option>Barbie</option>
            <option>The Batman</option>
            <option>Avengers Endgame</option>
          </select>

        </div>

        <div className="select-box">

          <FaCalendarAlt />

          <input type="date" />

        </div>

        <button className="find-button">
          Find Showtimes <FaSearch />
        </button>

      </div>

    </section>
  );
}

export default ChooseYourShowtime;
