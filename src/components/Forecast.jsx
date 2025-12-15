import React from "react";

function getWeatherEmoji(id) {
  if (id >= 200 && id < 600) return "🌧️";
  if (id >= 600 && id < 700) return "❄️";
  if (id === 800) return "☀️";
  if (id > 800 && id < 900) return "⛅";
  return "☁️";
}

function Forecast({ forecast }) {
  return (
    <div className="forecast-days">
      {forecast.map((day, idx) => (
        <div key={idx} className="forecast-card">
          <div className="forecast-day">{day.day}</div>
          <div className="forecast-icon">{getWeatherEmoji(day.weatherId)}</div>
          <div className="forecast-temp">{day.temp}°C</div>
        </div>
      ))}
    </div>
  );
}

export default Forecast;