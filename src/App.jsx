import React, { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import WeatherToday from "./components/WeatherToday";
import Forecast from "./components/Forecast";
import "./App.css";

const API_KEY = "0e68266fecd3d91b4e0c1fe252fab5fc"; // <-- Insert your OpenWeatherMap API key

function App() {
  const [city, setCity] = useState("New York");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchWeather(city);
    // eslint-disable-next-line
  }, []);

  async function fetchWeather(query) {
    if (!query) return;
    setLoading(true);
    try {
      // Geocoding
      const geoRes = await fetch(
        `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(
          query
        )}&limit=1&appid=${API_KEY}`
      );
      const geoData = await geoRes.json();
      if (!geoData.length) {
        setWeather(null);
        setForecast([]);
        setLoading(false);
        alert("City not found.");
        return;
      }
      const { lat, lon, name } = geoData[0];

      // Current Weather
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
      );
      const data = await res.json();

      // Forecast
      const forecastRes = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
      );
      const forecastData = await forecastRes.json();

      setCity(name);
      setWeather({
        temp: Math.round(data.main.temp),
        desc: data.weather[0].description,
        id: data.weather[0].id,
      });
      setForecast(processForecast(forecastData));
    } catch (err) {
      alert("Error fetching weather data.");
    }
    setLoading(false);
  }

function processForecast(forecastData) {
  const today = new Date();
  today.setHours(0,0,0,0);

  // Get next 4 days, each at their closest-to-noon entry
  const daysMap = {};
  for (const entry of forecastData.list) {
    const date = new Date(entry.dt * 1000);
    date.setHours(0,0,0,0);
    if (date > today) {
      const key = date.toISOString().split("T")[0];
      // Keep the entry closest to 12:00
      const hourDiff = Math.abs(new Date(entry.dt * 1000).getHours() - 12);
      if (
        !daysMap[key] ||
        hourDiff < Math.abs(daysMap[key].dateObj.getHours() - 12)
      ) {
        daysMap[key] = {
          dateObj: new Date(entry.dt * 1000),
          temp: Math.round(entry.main.temp),
          weatherId: entry.weather[0].id,
        };
      }
    }
  }

  // Sort dates and build array for the next 4 days
  const res = [];
  for (let i = 1; i <= 4; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    const key = d.toISOString().split("T")[0];
    if (daysMap[key]) {
      res.push({
        day: d.toLocaleString("en-US", { weekday: "long" }),
        temp: daysMap[key].temp,
        weatherId: daysMap[key].weatherId,
      });
    } else {
      // Placeholder if API missing data for that day
      res.push({
        day: d.toLocaleString("en-US", { weekday: "long" }),
        temp: "--",
        weatherId: 800, // default to "sunny"
      });
    }
  }
  return res;
}

  return (
    <div className="background">
      <div className="weather-app">
         <h1 className="app-title">Weather App</h1>
        <SearchBar
          onSearch={fetchWeather}
          loading={loading}
          defaultValue={city}
        />
        <WeatherToday city={city} weather={weather} />
        <Forecast forecast={forecast} />
      </div>
    </div>
  );
}

export default App;