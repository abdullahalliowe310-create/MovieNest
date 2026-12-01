
import React from "react";

import { FaArrowRight } from "react-icons/fa";

function ComingSoonShow() {

  const movies = [
    {
      title: "Dune Part Two",
      image:
        "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=500",
    },
    {
      title: "Wicked",
      image:
        "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=500",
    },
    {
      title: "Gladiator II",
      image:
        "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=500",
    },
    {
      title: "Moana 2",
      image:
        "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=500",
    },
  ];

  return (
    <section className="coming-soon">

      <div className="coming-heading">

        <div className="p-5 ">
          <h2>Coming Soon</h2>

          <p>
            Get ready for exciting new releases. Explore upcoming
            movies and be among the first to watch.
          </p>
        </div>

        <button className="view-coming">
          View All Coming Soon <FaArrowRight />
        </button>

      </div>

      <div className="coming-list">

        {movies.map((movie, index) => (
          <div className="coming-card" key={index}>

            <img src={movie.image} alt={movie.title} />

            <span className="coming-badge">
              Coming Soon
            </span>

            <div className="coming-info">
              <h3>{movie.title}</h3>
            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default ComingSoonShow;
