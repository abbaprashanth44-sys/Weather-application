import React from 'react';

const Loader = () => {
  return (
    <div className="loader-container">
      <div className="loader"></div>
      <p className="loader-text">Fetching weather data...</p>
    </div>
  );
};

export default Loader;
