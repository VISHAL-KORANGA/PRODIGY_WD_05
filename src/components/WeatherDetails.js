import React from 'react';
import './WeatherDetails.css';

const WeatherDetails = ({ weatherData, unit }) => {
  const {
    main: { humidity, pressure },
    wind: { speed, deg = 0 },
    visibility = 0,
    sys: { sunrise, sunset }
  } = weatherData;

  // Convert wind speed based on unit
  const windSpeed = unit === 'metric' 
    ? `${Math.round(speed * 3.6)} km/h` 
    : `${Math.round(speed)} mph`;

  // Convert visibility to km or miles
  const visibilityDistance = unit === 'metric'
    ? `${(visibility / 1000).toFixed(1)} km`
    : `${(visibility / 1609).toFixed(1)} mi`;

  // Convert pressure to appropriate unit
  const pressureValue = unit === 'metric'
    ? `${pressure} hPa`
    : `${(pressure * 0.02953).toFixed(2)} inHg`;

  // Format time from timestamp
  const formatTime = (timestamp) => {
    return new Date(timestamp * 1000).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Get wind direction
  const getWindDirection = (degrees) => {
    const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
    const index = Math.round(degrees / 45) % 8;
    return directions[index];
  };

  const weatherDetails = [
    {
      id: 'humidity',
      label: 'Humidity',
      value: `${humidity}%`,
      icon: '💧',
      description: 'Moisture in the air'
    },
    {
      id: 'wind',
      label: 'Wind',
      value: windSpeed,
      icon: '💨',
      description: `${getWindDirection(deg)} direction`
    },
    {
      id: 'pressure',
      label: 'Pressure',
      value: pressureValue,
      icon: '📊',
      description: 'Atmospheric pressure'
    },
    {
      id: 'visibility',
      label: 'Visibility',
      value: visibility ? visibilityDistance : 'N/A',
      icon: '👁️',
      description: 'How far you can see'
    },
    {
      id: 'sunrise',
      label: 'Sunrise',
      value: formatTime(sunrise),
      icon: '🌅',
      description: 'Dawn time'
    },
    {
      id: 'sunset',
      label: 'Sunset',
      value: formatTime(sunset),
      icon: '🌇',
      description: 'Dusk time'
    }
  ];

  return (
    <div className="weather-details">
      <h3 className="details-title">Weather Details</h3>
      <div className="details-grid">
        {weatherDetails.map((detail) => (
          <div key={detail.id} className="detail-card">
            <div className="detail-header">
              <span className="detail-icon">{detail.icon}</span>
              <span className="detail-label">{detail.label}</span>
            </div>
            <div className="detail-value">{detail.value}</div>
            <div className="detail-description">{detail.description}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WeatherDetails;