import React from 'react';

const WeatherCard = ({ weatherData }) => {
  const {
    location,
    current
  } = weatherData;

  const formatTime = (timeString) => {
    if (!timeString) return '';
    const date = new Date(timeString);
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  const formatDate = () => {
    const date = new Date();
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getWeatherIcon = (iconUrl) => {
    if (iconUrl) {
      return iconUrl;
    }
    return null;
  };

  return (
    <div className="weather-card">
      <div className="weather-content">
        {/* Header */}
        <div className="weather-header">
          <h2 className="city-name">{location.name}</h2>
          <p className="country-name">{location.country}</p>
          <p className="local-time">{formatTime(location.localtime)}</p>
          <p className="current-date">{formatDate()}</p>
        </div>

        {/* Main Weather Display */}
        <div className="weather-main">
          <div className="weather-icon-container">
            {current.weather_icons && current.weather_icons[0] ? (
              <img
                src={getWeatherIcon(current.weather_icons[0])}
                alt={current.weather_descriptions?.[0] || 'Weather icon'}
                className="weather-icon"
              />
            ) : (
              <div className="weather-icon">🌤️</div>
            )}
          </div>
          <div className="temperature">
            {Math.round(current.temperature)}
            <span className="temperature-unit">°C</span>
          </div>
          <p className="weather-description">
            {current.weather_descriptions?.[0] || 'Unknown'}
          </p>
          <p className="feels-like">
            Feels like {Math.round(current.feelslike)}°C
          </p>
        </div>

        {/* Weather Details Grid */}
        <div className="weather-details">
          <div className="detail-item">
            <div className="detail-icon">💧</div>
            <div className="detail-label">Humidity</div>
            <div className="detail-value">{current.humidity}%</div>
          </div>
          <div className="detail-item">
            <div className="detail-icon">💨</div>
            <div className="detail-label">Wind Speed</div>
            <div className="detail-value">{current.wind_speed} km/h</div>
          </div>
          <div className="detail-item">
            <div className="detail-icon">👁️</div>
            <div className="detail-label">Visibility</div>
            <div className="detail-value">{current.visibility} km</div>
          </div>
          <div className="detail-item">
            <div className="detail-icon">🌡️</div>
            <div className="detail-label">Pressure</div>
            <div className="detail-value">{current.pressure} mb</div>
          </div>
          <div className="detail-item">
            <div className="detail-icon">☁️</div>
            <div className="detail-label">Cloud Cover</div>
            <div className="detail-value">{current.cloudcover}%</div>
          </div>
          <div className="detail-item">
            <div className="detail-icon">☀️</div>
            <div className="detail-label">UV Index</div>
            <div className="detail-value">{current.uv_index}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;
