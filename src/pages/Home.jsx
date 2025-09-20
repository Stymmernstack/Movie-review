import React, { useState } from "react";
import axios from "axios";
import MovieCard from "../components/MovieCard";
import MovieDetail from "../components/SearchAndFilter";

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedMovie, setSelectedMovie] = useState(null);

  // Fetch movies by search term
  const fetchMovies = async () => {
    if (!search) return;
    try {
      const res = await axios.get(
        `https://www.omdbapi.com/?apikey=${import.meta.env.VITE_OMDB_API_KEY}&s=${search}`
      );
      setMovies(res.data.Search || []);
    } catch (err) {
      console.error(err);
    }
  };

  // Fetch full movie details
  const fetchMovieDetails = async (id) => {
    try {
      const res = await axios.get(
        `https://www.omdbapi.com/?apikey=${import.meta.env.VITE_OMDB_API_KEY}&i=${id}&plot=full`
      );
      setSelectedMovie(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-4">
      {/* Search Bar */}
      <div className="flex justify-center mb-6">
        <input
          type="text"
          placeholder="Search movies..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-1/2 p-2 border rounded-l-lg focus:outline-none"
        />
        <button
          onClick={fetchMovies}
          className="bg-blue-600 text-white px-4 rounded-r-lg"
        >
          Search
        </button>
      </div>

      {/* Movie Listings */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {movies.map((movie) => (
          <MovieCard
            key={movie.imdbID}
            movie={movie}
            onClick={() => fetchMovieDetails(movie.imdbID)}
          />
        ))}
      </div>

      {/* Movie Detail Modal */}
      {selectedMovie && (
        <MovieDetail
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      )}
    </div>
  );
};

export default Home;
