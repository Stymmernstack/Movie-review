import React from 'react';

const SearchAndFilter = ({ searchTerm, setSearchTerm, handleSearch }) => {
  return (
    <div className="flex justify-center my-4">
      <form onSubmit={handleSearch} className="flex w-full max-w-md">
        <input
          type="text"
          placeholder="Search for a movie..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full p-2 border border-gray-600 rounded-l-lg bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:border-yellow-500"
        />
        <button
          type="submit"
          className="p-2 bg-yellow-500 text-gray-900 font-bold rounded-r-lg hover:bg-yellow-400"
        >
          Search
        </button>
      </form>
    </div>
  );
};

export default SearchAndFilter;