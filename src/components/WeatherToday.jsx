import React from "react";

function getWeatherEmoji(id) {
  if (id >= 200 && id < 600) return "🌧️";
  if (id >= 600 && id < 700) return "❄️";
  if (id === 800) return "☀️";
  if (id > 800 && id < 900) return "⛅";
  return "☁️";
}

function getTodayName() {
  return new Date().toLocaleString("en-US", { weekday: "long" });
}

function WeatherToday({ city, weather }) {
  if (!weather) return null;
  return (
    <div className="current-weather">
      <div className="weather-icon">{getWeatherEmoji(weather.id)}</div>
      <div className="weather-info">
        <div>
          Today &mdash; <span className="today-weekday">{getTodayName()}</span>
        </div>
        <div className="city">{city}</div>
        <div className="temp">Temperature: {weather.temp}°C</div>
        <div className="desc">{weather.desc}</div>
      </div>
    </div>
  );
}

export default WeatherToday;