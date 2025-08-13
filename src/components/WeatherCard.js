import React from "react";
import "./WeatherCard.css";

const WeatherCard = ({ weatherData, unit, onToggleUnit, onGetLocation }) => {
  const {
    name,
    sys: { country },
    main: { temp, feels_like },
    weather,
  } = weatherData;

  const weatherCondition = weather[0];
  const temperature = Math.round(temp);
  const feelsLike = Math.round(feels_like);
  const unitSymbol = unit === "metric" ? "°C" : "°F";

  // Get weather icon URL
  const iconUrl = `https://openweathermap.org/img/wn/${weatherCondition.icon}@2x.png`;

  // Get weather background based on condition
  const getWeatherBackground = () => {
    const condition = weatherCondition.main.toLowerCase();
    if (condition.includes("clear")) return "clear-sky";
    if (condition.includes("cloud")) return "cloudy";
    if (condition.includes("rain")) return "rainy";
    if (condition.includes("snow")) return "snowy";
    if (condition.includes("thunder")) return "stormy";
    if (condition.includes("mist") || condition.includes("fog")) return "misty";
    return "default";
  };

  return (
    <div className={`weather-card ${getWeatherBackground()}`}>
      <div className="weather-card-header">
        <div className="location">
          <h2 className="city-name">{name}</h2>
          <p className="country-name">{country}</p>
        </div>
        <div className="weather-actions">
          <button
            className="location-btn"
            onClick={onGetLocation}
            title="Get current location"
          >
            📍
          </button>
          <button
            className="unit-toggle"
            onClick={onToggleUnit}
            title={`Switch to ${unit === "metric" ? "Fahrenheit" : "Celsius"}`}
          >
            {unit === "metric" ? "°F" : "°C"}
          </button>
        </div>
      </div>
      <div className="weather-main">
        <div className="weather-icon">
          <img
            src={iconUrl}
            alt={weatherCondition.description}
            className="weather-img"
          />
        </div>

        <div className="temperature-section">
          <div className="current-temp">
            {temperature}
            <span className="temp-unit">{unitSymbol}</span>
          </div>
          <div className="feels-like">
            Feels like {feelsLike}
            {unitSymbol}
          </div>
        </div>
      </div>
      <div className="weather-description">
        <h3 className="condition-name">{weatherCondition.main}</h3>
        <p className="condition-desc">
          {weatherCondition.description.charAt(0).toUpperCase() +
            weatherCondition.description.slice(1)}
        </p>
      </div>
    </div>
  );
};

export default WeatherCard;
