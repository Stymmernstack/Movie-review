import React from 'react';

const MovieCard = ({ movie, onMovieClick }) => {
  const posterUrl = movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x450.png?text=No+Poster";

  return (
    <div 
      className="bg-gray-800 rounded-lg shadow-lg overflow-hidden cursor-pointer transform hover:scale-105 transition-transform duration-300"
      onClick={() => onMovieClick(movie.imdbID)}
    >
      <img src={posterUrl} alt={movie.Title} className="w-full h-auto object-cover" />
      <div className="p-4 text-center">
        <h3 className="text-lg font-bold text-white truncate">{movie.Title}</h3>
        <p className="text-gray-400">{movie.Year}</p>
      </div>
    </div>
  );
};

export default MovieCard;