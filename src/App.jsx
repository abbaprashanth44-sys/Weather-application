import React, { useState, useEffect, useCallback } from 'react';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import Loader from './components/Loader';

const API_KEY = import.meta.env.VITE_WEATHER_KEY;
const API_URL = 'http://api.weatherstack.com/current';

const App = () => {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [darkMode, setDarkMode] = useState(false);
  const [weatherTheme, setWeatherTheme] = useState('');

  // Get weather theme based on temperature and conditions
  const getWeatherTheme = (data) => {
    if (!data || !data.current) return '';
    
    const temp = data.current.temperature;
    const description = data.current.weather_descriptions?.[0]?.toLowerCase() || '';
    
    // Check for rain/snow conditions
    if (description.includes('rain') || 
        description.includes('drizzle') || 
        description.includes('thunder') ||
        description.includes('snow') ||
        description.includes('sleet') ||
        description.includes('hail') ||
        description.includes('mist') ||
        description.includes('fog')) {
      return 'rainy';
    }
    
    // Check for cloudy/overcast
    if (description.includes('cloud') || description.includes('overcast')) {
      if (temp <= 10) return 'cold';
      if (temp >= 25) return 'hot';
      return 'moderate';
    }
    
    // Temperature-based themes
    if (temp <= 10) return 'cold';
    if (temp >= 30) return 'hot';
    if (temp >= 18 && temp <= 28) return 'moderate';
    
    return '';
  };

  // Fetch weather data
  const fetchWeather = useCallback(async (query) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(
        `${API_URL}?access_key=${API_KEY}&query=${encodeURIComponent(query)}`
      );
      
      if (!response.ok) {
        throw new Error('Network error. Please check your connection.');
      }
      
      const data = await response.json();
      
      if (data.error) {
        switch (data.error.code) {
          case 601:
            throw new Error('City not found. Please check the spelling and try again.');
          case 101:
          case 102:
          case 103:
            throw new Error('Invalid API key. Please check your configuration.');
          case 104:
            throw new Error('API usage limit reached. Please try again later.');
          default:
            throw new Error(data.error.info || 'An error occurred while fetching weather data.');
        }
      }
      
      if (!data.location || !data.current) {
        throw new Error('Invalid response from weather service.');
      }
      
      setWeatherData(data);
      setWeatherTheme(getWeatherTheme(data));
    } catch (err) {
      setError(err.message);
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  }, []);

  // Handle geolocation
  const handleLocationRequest = useCallback(() => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.');
      return;
    }

    setLoading(true);
    setError(null);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        fetchWeather(`${latitude},${longitude}`);
      },
      (err) => {
        setLoading(false);
        switch (err.code) {
          case err.PERMISSION_DENIED:
            setError('Location access denied. Please enable location permissions or search manually.');
            break;
          case err.POSITION_UNAVAILABLE:
            setError('Location information unavailable. Please try searching manually.');
            break;
          case err.TIMEOUT:
            setError('Location request timed out. Please try searching manually.');
            break;
          default:
            setError('An error occurred while getting your location.');
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0
      }
    );
  }, [fetchWeather]);

  // Toggle dark mode
  const toggleDarkMode = useCallback(() => {
    setDarkMode(prev => !prev);
  }, []);

  // Try to get user's location on initial load
  useEffect(() => {
    if (navigator.geolocation) {
      handleLocationRequest();
    }
  }, [handleLocationRequest]);

  // Get app class based on theme
  const getAppClass = () => {
    const classes = ['app'];
    if (darkMode) classes.push('dark');
    else classes.push('light');
    if (weatherTheme) classes.push(weatherTheme);
    return classes.join(' ');
  };

  return (
    <div className={getAppClass()}>
      {/* Theme Toggle */}
      <button 
        className="theme-toggle"
        onClick={toggleDarkMode}
        title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
        aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
      >
        {darkMode ? '☀️' : '🌙'}
      </button>

      <div className="container">
        {/* Search Bar */}
        <SearchBar 
          onSearch={fetchWeather}
          onLocationRequest={handleLocationRequest}
          isLoading={loading}
        />

        {/* Loading State */}
        {loading && <Loader />}

        {/* Error State */}
        {error && !loading && (
          <div className="error-container">
            <div className="error-icon">⚠️</div>
            <h3 className="error-title">Oops!</h3>
            <p className="error-message">{error}</p>
          </div>
        )}

        {/* Weather Data */}
        {weatherData && !loading && !error && (
          <WeatherCard weatherData={weatherData} />
        )}

        {/* Initial State - No data yet */}
        {!weatherData && !loading && !error && (
          <div className="initial-container">
            <div className="initial-icon">🌤️</div>
            <h3 className="initial-title">Weather App</h3>
            <p className="initial-subtitle">
              Search for a city or use your location to get started
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
