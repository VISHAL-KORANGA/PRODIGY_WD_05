import React from 'react';
import './ErrorDisplay.css';

const ErrorDisplay = ({ error, onRetry }) => {
  const getErrorIcon = () => {
    if (error.includes('location')) return '📍';
    if (error.includes('not found')) return '🏙️';
    if (error.includes('network') || error.includes('fetch')) return '🌐';
    return '⚠️';
  };

  const getErrorType = () => {
    if (error.includes('location')) return 'Location Error';
    if (error.includes('not found')) return 'City Not Found';
    if (error.includes('network') || error.includes('fetch')) return 'Connection Error';
    return 'Weather Error';
  };

  return (
    <div className="error-container">
      <div className="error-content">
        <div className="error-icon">{getErrorIcon()}</div>
        <h3 className="error-title">{getErrorType()}</h3>
        <p className="error-message">{error}</p>

        <div className="error-suggestions">
          <h4>Try these suggestions:</h4>
          <ul>
            <li>Check your internet connection</li>
            <li>Make sure the city name is spelled correctly</li>
            <li>Try searching for a major city nearby</li>
            <li>Enable location services for automatic detection</li>
          </ul>
        </div>

        <button className="error-retry" onClick={onRetry}>
          <span className="retry-icon">🔄</span>
          Try Again
        </button>
      </div>
    </div>
  );
};

export default ErrorDisplay;