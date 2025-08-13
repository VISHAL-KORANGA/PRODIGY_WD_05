import React from 'react';
import './LoadingSpinner.css';

const LoadingSpinner = () => {
  return (
    <div className="loading-container">
      <div className="loading-spinner">
        <div className="spinner-ring"></div>
        <div className="spinner-ring"></div>
        <div className="spinner-ring"></div>
        <div className="weather-icon-loading">🌤️</div>
      </div>
      <div className="loading-text">
        <h3>Fetching Weather Data</h3>
        <p>Please wait while we get the latest weather information...</p>
      </div>
    </div>
  );
};

export default LoadingSpinner;