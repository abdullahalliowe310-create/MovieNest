
import React from "react";

import { FaArrowRight } from "react-icons/fa";

function NowShowingNow() {

  const movies = [
    {
      title: "Spider-Man No Way Home",
      image:
        "https://images.unsplash.com/photo-1635805737707-575885ab0820?w=500",
      times: ["10:00 AM", "1:00 PM", "4:00 PM", "7:00 PM"],
    },
    {
      title: "Inception",
      image:
        "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=500",
      times: ["11:00 AM", "2:00 PM", "5:00 PM", "8:00 PM"],
    },
    {
      title: "Barbie",
      image:
        "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=500",
      times: ["11:30 AM", "2:30 PM", "5:30 PM", "8:30 PM"],
    },
    {
      title: "The Batman",
      image:
        "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=500",
      times: ["12:00 PM", "3:00 PM", "6:00 PM", "9:00 PM"],
    },
    {
      title: "Avengers Endgame",
      image:
        "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500",
      times: ["1:00 PM", "4:00 PM", "7:00 PM", "10:00 PM"],
    },
    {
      title: "Avengers Endgame",
      image:
        "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500",
      times: ["1:00 PM", "4:00 PM", "7:00 PM", "10:00 PM"],
    },
    {
      title: "Avengers Endgame",
      image:
        "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500",
      times: ["1:00 PM", "4:00 PM", "7:00 PM", "10:00 PM"],
    },
    {
      title: "Avengers Endgame",
      image:
        "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500",
      times: ["1:00 PM", "4:00 PM", "7:00 PM", "10:00 PM"],
    },
    {
      title: "Avengers Endgame",
      image:
        "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500",
      times: ["1:00 PM", "4:00 PM", "7:00 PM", "10:00 PM"],
    },
    {
      title: "Avengers Endgame",
      image:
        "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500",
      times: ["1:00 PM", "4:00 PM", "7:00 PM", "10:00 PM"],
    },
  ];

  return (
    <section className="now-showing bg-white">

      <div className="showing-heading">

        <div>
          <h2 className="text-black">Now Showing</h2>

          <p className="text-black">
            Discover the movies currently playing in cinemas
            and find your next favourite film.
          </p>
        </div>

        <button className="view-movies">
          View All Movies <FaArrowRight />
        </button>

      </div>

      <div className="movie-list">

        {movies.map((movie, index) => (
          <div className="movie-card" key={index}>

            <img src={movie.image} alt={movie.title} />

            <div className="movie-details">

              <h3>{movie.title}</h3>

              <div className="showtimes">

                {movie.times.map((time, i) => (
                  <button key={i}>
                    {time}
                  </button>
                ))}

              </div>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default NowShowingNow;
