# React Weather App

A modern, responsive weather application built with React that provides real-time weather updates based on user location or city search.

## Features

- 🌍 **Automatic Location Detection**: Uses geolocation API to detect user's current location
- 🔍 **City Search**: Search for weather in any city worldwide with autocomplete suggestions
- 🌡️ **Temperature Units**: Toggle between Celsius and Fahrenheit
- 📱 **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- 🎨 **Dynamic Backgrounds**: Weather-appropriate color schemes
- 📊 **Detailed Weather Info**: Temperature, humidity, wind speed, pressure, visibility, sunrise/sunset
- ⚡ **Loading States**: Beautiful loading animations while fetching data
- 🚨 **Error Handling**: Comprehensive error handling with helpful suggestions

## Technologies Used

- **React 18**: Modern React with hooks
- **CSS3**: Modern styling with backdrop filters and animations
- **OpenWeatherMap API**: Weather data provider
- **Geolocation API**: Browser location detection

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn
- OpenWeatherMap API key

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/react-weather-app.git
   cd react-weather-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Get your API key:
   - Sign up at [OpenWeatherMap](https://openweathermap.org/api)
   - Get your free API key
   - Replace `YOUR_API_KEY_HERE` in `src/App.js` with your actual API key

4. Start the development server:
   ```bash
   npm start
   ```

5. Open [http://localhost:3000](http://localhost:3000) to view it in the browser

## Project Structure

```
src/
├── components/
│   ├── WeatherCard.js       # Main weather display component
│   ├── WeatherCard.css
│   ├── SearchBar.js         # Search input with suggestions
│   ├── SearchBar.css
│   ├── WeatherDetails.js    # Detailed weather information
│   ├── WeatherDetails.css
│   ├── LoadingSpinner.js    # Loading animation component
│   ├── LoadingSpinner.css
│   ├── ErrorDisplay.js      # Error handling component
│   └── ErrorDisplay.css
├── App.js                   # Main application component
├── App.css                  # Global styles
├── index.js                 # React entry point
└── index.css                # Base styles
```

## API Configuration

The app uses OpenWeatherMap API. To set up:

1. Create an account at [OpenWeatherMap](https://openweathermap.org/api)
2. Subscribe to the "Current Weather Data" API (free tier available)
3. Copy your API key
4. Replace `YOUR_API_KEY_HERE` in `src/App.js` with your key:

```javascript
const API_CONFIG = {
  baseUrl: 'https://api.openweathermap.org/data/2.5/weather',
  apiKey: 'your-actual-api-key-here'
};
```

## Available Scripts

- `npm start`: Runs the app in development mode
- `npm build`: Builds the app for production
- `npm test`: Launches the test runner
- `npm eject`: Removes the single build dependency

## Features in Detail

### Weather Card
- Real-time temperature display
- Weather condition with appropriate icons
- Location information
- "Feels like" temperature
- Dynamic background based on weather conditions

### Search Functionality
- City name autocomplete
- Popular cities suggestions
- Real-time search as you type
- Error handling for invalid cities

### Weather Details
- Humidity levels
- Wind speed and direction
- Atmospheric pressure
- Visibility distance
- Sunrise and sunset times

### Responsive Design
- Mobile-first approach
- Tablet and desktop optimizations
- Touch-friendly interface
- Smooth animations and transitions

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Weather data provided by [OpenWeatherMap](https://openweathermap.org/)
- Icons from OpenWeatherMap icon set
- Design inspiration from modern weather applications

## Support

If you have any questions or run into issues, please open an issue on GitHub or contact the maintainers.
