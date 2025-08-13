import React, { useState, useEffect } from 'react';
import './App.css';
import WeatherCard from './components/WeatherCard';
import SearchBar from './components/SearchBar';
import WeatherDetails from './components/WeatherDetails';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorDisplay from './components/ErrorDisplay';

// Multiple API options for better reliability
const API_CONFIG = {
  // Option 1: OpenWeatherMap (requires API key)
  openWeather: {
    baseUrl: 'https://api.openweathermap.org/data/2.5/weather',
    apiKey: 'YOUR_API_KEY_HERE' // Replace with your actual API key
  },
  // Option 2: Open-Meteo (free, no API key required)
  openMeteo: {
    baseUrl: 'https://api.open-meteo.com/v1/forecast',
    geocodingUrl: 'https://geocoding-api.open-meteo.com/v1/search'
  }
};

// Mock data for demonstration when APIs fail
const MOCK_WEATHER_DATA = {
  name: "New York",
  sys: { country: "US", sunrise: 1677649200, sunset: 1677690000 },
  main: {
    temp: 15,
    feels_like: 13,
    humidity: 65,
    pressure: 1013
  },
  wind: {
    speed: 3.5,
    deg: 180
  },
  weather: [{
    main: "Clouds",
    description: "partly cloudy",
    icon: "02d"
  }],
  visibility: 10000
};

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [unit, setUnit] = useState('metric');
  const [useDemo, setUseDemo] = useState(false);

  // Function to fetch weather using Open-Meteo API (free)
  const fetchWeatherOpenMeteo = async (city) => {
    try {
      // Step 1: Get coordinates for the city
      const geocodingUrl = `${API_CONFIG.openMeteo.geocodingUrl}?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;
      const geoResponse = await fetch(geocodingUrl);
      
      if (!geoResponse.ok) {
        throw new Error('Failed to find city location');
      }
      
      const geoData = await geoResponse.json();
      
      if (!geoData.results || geoData.results.length === 0) {
        throw new Error(`City "${city}" not found. Please check the spelling and try again.`);
      }
      
      const location = geoData.results[0];
      const { latitude, longitude, name, country } = location;
      
      // Step 2: Get weather data
      const weatherUrl = `${API_CONFIG.openMeteo.baseUrl}?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,pressure_msl,wind_speed_10m,wind_direction_10m&daily=sunrise,sunset&timezone=auto`;
      
      const weatherResponse = await fetch(weatherUrl);
      
      if (!weatherResponse.ok) {
        throw new Error('Failed to fetch weather data');
      }
      
      const weatherData = await weatherResponse.json();
      
      // Convert Open-Meteo data to OpenWeatherMap format
      const convertedData = {
        name: name,
        sys: { 
          country: country,
          sunrise: new Date(weatherData.daily.sunrise[0]).getTime() / 1000,
          sunset: new Date(weatherData.daily.sunset[0]).getTime() / 1000
        },
        main: {
          temp: weatherData.current.temperature_2m,
          feels_like: weatherData.current.apparent_temperature,
          humidity: weatherData.current.relative_humidity_2m,
          pressure: weatherData.current.pressure_msl
        },
        wind: {
          speed: weatherData.current.wind_speed_10m,
          deg: weatherData.current.wind_direction_10m
        },
        weather: [{
          main: getWeatherCondition(weatherData.current.weather_code),
          description: getWeatherDescription(weatherData.current.weather_code),
          icon: getWeatherIcon(weatherData.current.weather_code, weatherData.current.is_day)
        }],
        visibility: 10000
      };
      
      return convertedData;
    } catch (error) {
      throw error;
    }
  };

  // Weather condition mappings
  const getWeatherCondition = (code) => {
    const conditions = {
      0: 'Clear', 1: 'Clear', 2: 'Clouds', 3: 'Clouds',
      45: 'Mist', 48: 'Mist',
      51: 'Drizzle', 53: 'Drizzle', 55: 'Drizzle',
      61: 'Rain', 63: 'Rain', 65: 'Rain',
      71: 'Snow', 73: 'Snow', 75: 'Snow',
      80: 'Rain', 81: 'Rain', 82: 'Rain',
      95: 'Thunderstorm', 96: 'Thunderstorm', 99: 'Thunderstorm'
    };
    return conditions[code] || 'Clear';
  };

  const getWeatherDescription = (code) => {
    const descriptions = {
      0: 'clear sky', 1: 'mainly clear', 2: 'partly cloudy', 3: 'overcast',
      45: 'fog', 48: 'depositing rime fog',
      51: 'light drizzle', 53: 'moderate drizzle', 55: 'dense drizzle',
      61: 'slight rain', 63: 'moderate rain', 65: 'heavy rain',
      71: 'slight snow', 73: 'moderate snow', 75: 'heavy snow',
      80: 'slight rain showers', 81: 'moderate rain showers', 82: 'violent rain showers',
      95: 'thunderstorm', 96: 'thunderstorm with slight hail', 99: 'thunderstorm with heavy hail'
    };
    return descriptions[code] || 'clear sky';
  };

  const getWeatherIcon = (code, isDay) => {
    const dayIcons = {
      0: '01d', 1: '01d', 2: '02d', 3: '03d',
      45: '50d', 48: '50d',
      51: '09d', 53: '09d', 55: '09d',
      61: '10d', 63: '10d', 65: '10d',
      71: '13d', 73: '13d', 75: '13d',
      80: '09d', 81: '09d', 82: '09d',
      95: '11d', 96: '11d', 99: '11d'
    };
    
    const nightIcons = {
      0: '01n', 1: '01n', 2: '02n', 3: '03n',
      45: '50n', 48: '50n',
      51: '09n', 53: '09n', 55: '09n',
      61: '10n', 63: '10n', 65: '10n',
      71: '13n', 73: '13n', 75: '13n',
      80: '09n', 81: '09n', 82: '09n',
      95: '11n', 96: '11n', 99: '11n'
    };
    
    const icons = isDay ? dayIcons : nightIcons;
    return icons[code] || '01d';
  };

  // Main function to fetch weather data
  const fetchWeatherData = async (query, cityName = null) => {
    setLoading(true);
    setError(null);

    try {
      let data;
      
      // Try Open-Meteo first (free API)
      if (cityName) {
        try {
          data = await fetchWeatherOpenMeteo(cityName);
          console.log('Using Open-Meteo API');
        } catch (openMeteoError) {
          console.log('Open-Meteo failed:', openMeteoError.message);
          throw openMeteoError;
        }
      }
      
      setWeatherData(data);
      setUseDemo(false);
    } catch (err) {
      console.error('Weather fetch error:', err);
      
      // If search is for demo, show demo data
      if (cityName && (cityName.toLowerCase().includes('demo') || cityName.toLowerCase().includes('test'))) {
        setWeatherData({...MOCK_WEATHER_DATA, name: 'Demo City'});
        setUseDemo(true);
        setError(null);
      } else {
        setError(err.message || 'Unable to fetch weather data. Try searching for "demo" to see a working example.');
        setWeatherData(null);
        setUseDemo(false);
      }
    } finally {
      setLoading(false);
    }
  };

  // Function to get weather by city name
  const getWeatherByCity = (city) => {
    if (!city || city.trim() === '') {
      setError('Please enter a city name');
      return;
    }
    
    const trimmedCity = city.trim();
    fetchWeatherData(`q=${trimmedCity}`, trimmedCity);
  };

  // Function to get user's current location
  const getCurrentLocation = () => {
    setLoading(true);
    setError(null);

    if (!navigator.geolocation) {
      setError('Geolocation is not supported by this browser. Please search for a city manually or try "demo" for a working example.');
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        
        // Use reverse geocoding to get city name from coordinates
        try {
          const reverseGeoUrl = `${API_CONFIG.openMeteo.geocodingUrl}?latitude=${latitude}&longitude=${longitude}&count=1&language=en&format=json`;
          const response = await fetch(reverseGeoUrl);
          const data = await response.json();
          
          if (data.results && data.results.length > 0) {
            const cityName = data.results[0].name;
            getWeatherByCity(cityName);
          } else {
            throw new Error('Unable to determine city from location');
          }
        } catch (error) {
          setError('Unable to get weather for your location. Please search for a city manually.');
          setLoading(false);
        }
      },
      (error) => {
        console.error('Geolocation error:', error);
        setError('Unable to retrieve your location. Please search for a city manually or try "demo" for a working example.');
        setLoading(false);
      },
      {
        timeout: 10000,
        enableHighAccuracy: false,
        maximumAge: 300000
      }
    );
  };

  // Function to toggle temperature unit
  const toggleUnit = () => {
    const newUnit = unit === 'metric' ? 'imperial' : 'metric';
    setUnit(newUnit);
    
    if (weatherData && useDemo) {
      // Convert demo data temperature
      const convertedTemp = newUnit === 'imperial' 
        ? (weatherData.main.temp * 9/5) + 32 
        : (weatherData.main.temp - 32) * 5/9;
      const convertedFeelsLike = newUnit === 'imperial'
        ? (weatherData.main.feels_like * 9/5) + 32
        : (weatherData.main.feels_like - 32) * 5/9;
      
      setWeatherData({
        ...weatherData,
        main: {
          ...weatherData.main,
          temp: Math.round(convertedTemp),
          feels_like: Math.round(convertedFeelsLike)
        }
      });
    }
  };

  // Function to retry after error
  const handleRetry = () => {
    if (weatherData && weatherData.name) {
      getWeatherByCity(weatherData.name);
    } else {
      getCurrentLocation();
    }
  };

  return (
    <div className="App">
      <div className="container">
        <header className="app-header">
          <h1 className="app-title">Weather App</h1>
          <p className="app-subtitle">
            Get real-time weather updates • Try searching for "demo" for a working example
          </p>
        </header>

        <SearchBar onSearch={getWeatherByCity} loading={loading} />

        <div className="weather-container">
          {loading && <LoadingSpinner />}
          
          {error && !loading && (
            <ErrorDisplay error={error} onRetry={handleRetry} />
          )}

          {weatherData && !loading && !error && (
            <>
              <WeatherCard 
                weatherData={weatherData} 
                unit={unit}
                onToggleUnit={toggleUnit}
                onGetLocation={getCurrentLocation}
                isDemoMode={useDemo}
              />
              <WeatherDetails weatherData={weatherData} unit={unit} />
            </>
          )}
        </div>

        {/* Instructions for users */}
        <div className="app-instructions">
          <details>
            <summary>📖 How to use this app</summary>
            <div className="instructions-content">
              <h4>🌍 Search Tips:</h4>
              <ul>
                <li>Search for major cities like "London", "Tokyo", "New York"</li>
                <li>Try "demo" or "test" to see a working example</li>
                <li>Allow location access for automatic weather detection</li>
                <li>Use city names in English for best results</li>
              </ul>
              
              <h4>🔑 API Information:</h4>
              <p>This app uses Open-Meteo API (free) for weather data. No API key required!</p>
            </div>
          </details>
        </div>
      </div>
    </div>
  );
}

export default App;
