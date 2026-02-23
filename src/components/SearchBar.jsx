import React, { useState, useCallback } from 'react';

const SearchBar = ({ onSearch, onLocationRequest, isLoading }) => {
  const [city, setCity] = useState('');

  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    if (city.trim() && !isLoading) {
      onSearch(city.trim());
    }
  }, [city, isLoading, onSearch]);

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Enter') {
      handleSubmit(e);
    }
  }, [handleSubmit]);

  return (
    <div className="search-container">
      <form onSubmit={handleSubmit} className="search-wrapper">
        <div className="search-input-wrapper">
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Enter city name..."
            className="search-input"
            disabled={isLoading}
            aria-label="City name"
          />
        </div>
        <button
          type="button"
          onClick={onLocationRequest}
          disabled={isLoading}
          className="location-button"
          title="Use my location"
          aria-label="Use my location"
        >
          📍
        </button>
        <button
          type="submit"
          disabled={isLoading || !city.trim()}
          className="search-button"
          aria-label="Search weather"
        >
          {isLoading ? '...' : 'Search'}
        </button>
      </form>
    </div>
  );
};

export default SearchBar;
