import { useState } from "react";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);

  const API_KEY = "abdbd8a48bc24f3296061724260704";

  const getWeather = async () => {
    if (!city) return;

    try {
      const res = await fetch(
        `http://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${city}&days=3&aqi=yes`
      );
      const data = await res.json();

      // handle invalid city
      if (data.error) {
        alert("City not found!");
        setWeather(null);
        setForecast([]);
        return;
      }

      setWeather(data);
      setForecast(data.forecast.forecastday);
    } catch (error) {
      console.error("Error fetching weather:", error);
    }
  };

  return (
    <div className="app">
      <h1>Weather App 🌤️</h1>

      <div className="search-box">
        <input
          type="text"
          placeholder="Enter city..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button onClick={getWeather}>Search</button>
      </div>

      {weather && (
        <div className="weather-card">
          <h2>
            {weather.location.name}, {weather.location.country}
          </h2>

          <img
            src={weather.current.condition.icon}
            alt="weather icon"
          />

          <p className="temp">{weather.current.temp_c}°C</p>
          <p>{weather.current.condition.text}</p>

          <div className="details">
            <p>Humidity: {weather.current.humidity}%</p>
            <p>Wind: {weather.current.wind_kph} km/h</p>
            <p>Feels like: {weather.current.feelslike_c}°C</p>
            <p>UV Index: {weather.current.uv}</p>
          </div>
        </div>
      )}

      {forecast.length > 0 && (
        <div className="forecast">
          {forecast.map((day, index) => (
            <div key={index} className="forecast-card">
              <p>
                {new Date(day.date).toLocaleDateString(undefined, {
                  weekday: "short",
                })}
              </p>
              <img src={day.day.condition.icon} alt="icon" />
              <p>{day.day.avgtemp_c}°C</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;