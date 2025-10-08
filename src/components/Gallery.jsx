import React, { useState, useEffect } from "react";

export default function Gallery({ title, searchTerm }) {
  const [movies, setMovies] = useState([]);
  const apiKey = "73aa4e34";

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const res = await fetch(`https://www.omdbapi.com/?apikey=${apiKey}&s=${encodeURIComponent(searchTerm)}`);
        const data = await res.json();
        if (data.Search) {
          setMovies(data.Search);
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchMovies();
  }, [searchTerm]);

  return (
    <div className="mb-5">
      <h4>{title}</h4>
      <div className="d-flex overflow-auto py-2">
        {movies.map((movie, idx) => (
          <div key={movie.imdbID + idx} className="me-2" style={{ minWidth: "160px" }}>
            <img
              src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/160x240?text=No+Image"}
              alt={movie.Title}
              className="img-fluid rounded"
            />
            <p className="mt-1 text-center" style={{ fontSize: "0.8rem" }}>{movie.Title}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
