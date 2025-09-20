import { useState, useEffect } from "react";
import axios from "axios";
import MovieCard from "./components/MovieCard";
import RatingStars from "./components/RatingStars";
import SearchAndFilter from "./components/SearchAndFilter";

const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
const API_URL = import.meta.env.VITE_OMDB_BASE_URL || "https://www.omdbapi.com/";

const App = () => {
  const [movies, setMovies] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedMovie, setSelectedMovie] = useState(null);

  useEffect(() => {
    fetchMovies("star wars"); // Initial search
  }, []);

  const fetchMovies = async (title) => {
    if (!title) {
      setMovies([]);
      setError(null);
      return;
    }
    setLoading(true);
    setError(null);
    setSelectedMovie(null);

    try {
      const res = await axios.get(API_URL, {
        params: {
          s: title,
          apikey: API_KEY,
        },
      });

      if (res.data.Response === "True") {
        setMovies(res.data.Search);
      } else {
        setMovies([]);
        setError(res.data.Error);
      }
    } catch (err) {
      setError("Failed to fetch movies. Please check your network connection or API key.");
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchMovieDetails = async (id) => {
    setLoading(true);
    setError(null);
    try {
      const res = await axios.get(API_URL, {
        params: {
          i: id,
          plot: "full",
          apikey: API_KEY,
        },
      });
      if (res.data.Response === "True") {
        setSelectedMovie(res.data);
      } else {
        setError(res.data.Error);
      }
    } catch (err) {
      setError("Failed to fetch movie details.");
    } finally {
      setLoading(false);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchMovies(searchTerm);
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-4xl font-bold text-center my-6 text-yellow-500">
        Movie Review App
      </h1>

      <SearchAndFilter 
        searchTerm={searchTerm} 
        setSearchTerm={setSearchTerm} 
        handleSearch={handleSearchSubmit} 
      />

      {loading && <p className="text-center text-lg mt-4">Loading...</p>}
      {error && <p className="text-center text-red-400 mt-4">{error}</p>}

      {!loading && !error && movies.length > 0 && (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-8">
          {movies.map((movie) => (
            <MovieCard
              key={movie.imdbID}
              movie={movie}
              onMovieClick={fetchMovieDetails}
            />
          ))}
        </div>
      )}

      {!loading && !error && movies.length === 0 && searchTerm && (
        <p className="text-center text-xl mt-8">No movies found for "{searchTerm}".</p>
      )}

      {selectedMovie && (
        <MovieDetail
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      )}
    </div>
  );
};

export default App;
